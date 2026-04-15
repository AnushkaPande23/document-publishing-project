// routes/settings.js
import express from "express";
import Settings from "../models/Settings.js";
import { protect } from "../middleware/auth.js"; // Admin authentication

const router = express.Router();

// GET current settings
router.get("/", protect, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({}); // Default settings create
    }
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

// UPDATE settings
router.put("/", protect, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) settings = await Settings.create({});

    const { theme, maxUploadSize, allowedFileTypes, notificationsEnabled } = req.body;

    if (theme) settings.theme = theme;
    if (maxUploadSize) settings.maxUploadSize = maxUploadSize;
    if (allowedFileTypes) settings.allowedFileTypes = allowedFileTypes;
    if (notificationsEnabled !== undefined) settings.notificationsEnabled = notificationsEnabled;

    settings.updatedAt = Date.now();
    await settings.save();

    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

export default router;