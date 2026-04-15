import express from 'express';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import User from '../models/User.js';

const router = express.Router();

/* ================= TOKEN ================= */
const genToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

/* ================= EMAIL SETUP ================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Must be App Password
  },
});

/* ================= SIGNUP ================= */
router.post('/signup', async (req, res) => {
  try {
    const user = await User.create({
      email: req.body.email,
      password: req.body.password,
      role: 'admin'
    });

    const token = genToken(user._id);

    res.status(201).json({
      token,
      user: { id: user._id, email: user.email }
    });

  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: 'Email already exists' });
    res.status(400).json({ message: err.message || 'Signup failed' });
  }
});

/* ================= LOGIN ================= */
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = genToken(user._id);

    res.json({
      token,
      user: { id: user._id, email: user.email }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ================= FORGOT PASSWORD ================= */
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // 🔐 Generate secure token
    const token = crypto.randomBytes(32).toString("hex");

    // Save token + expiry (1 hour)
    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + 60 * 60 * 1000;
    await user.save();

    const resetLink = `http://localhost:3000/admin/reset-password/${token}`;

    // 📩 Send email with try/catch
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Password Reset",
        html: `
          <h3>Password Reset</h3>
          <p>Click the link below to reset your password:</p>
          <a href="${resetLink}">${resetLink}</a>
          <p>This link expires in 1 hour.</p>
        `,
      });
    } catch (emailErr) {
      console.error("Email send error:", emailErr);
      return res.status(500).json({ message: "Failed to send email. Check your email config." });
    }

    res.json({ message: "Reset link sent to your email" });

  } catch (err) {
    console.error("Forgot Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= RESET PASSWORD ================= */
router.post('/reset-password/:token', async (req, res) => {
  try {
    const user = await User.findOne({
      resetToken: req.params.token,
      resetTokenExpiry: { $gt: Date.now() }
    });

    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    const { password } = req.body;
    if (!password) return res.status(400).json({ message: "Password required" });

    // 🔐 Password validations
    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    const regex = /^(?=.*[A-Za-z])(?=.*\d)/;
    if (!regex.test(password))
      return res.status(400).json({ message: "Password must contain letter and number" });

    // Save new password
    user.password = password;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();

    res.json({ message: "Password updated successfully" });

  } catch (err) {
    console.error("Reset Password Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;