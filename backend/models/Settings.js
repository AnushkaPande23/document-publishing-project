// models/Settings.js
import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema({
  theme: { type: String, default: "light" }, // light / dark
  maxUploadSize: { type: Number, default: 10485760 }, // 10MB
  allowedFileTypes: { type: [String], default: ["pdf", "docx", "jpg", "png"] },
  notificationsEnabled: { type: Boolean, default: true },
  updatedAt: { type: Date, default: Date.now }
});

const Settings = mongoose.model("Settings", settingsSchema);
export default Settings;