import React, { useState } from 'react';

const AdminSettings = () => {
  const [themeLight, setThemeLight] = useState(true); // true = Light, false = Dark
  const [maxUpload, setMaxUpload] = useState(10485760);
  const [fileTypes, setFileTypes] = useState('pdf,docx,jpg,png');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleSave = () => {
    const settings = {
      theme: themeLight ? 'Light' : 'Dark',
      maxUpload,
      fileTypes,
      notificationsEnabled,
    };
    console.log('Saved settings:', settings);
    alert('Settings saved!');
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-50 rounded-xl shadow-md space-y-6 font-sans">
      <h2 className="text-2xl font-bold text-gray-800">Admin Settings</h2>

      {/* Theme Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-gray-700 font-medium">Theme</span>
        <div
          onClick={() => setThemeLight(!themeLight)}
          className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
            themeLight ? 'bg-yellow-400 justify-start' : 'bg-gray-800 justify-end'
          }`}
        >
          <div
            className="w-7 h-7 rounded-full shadow-md bg-white flex items-center justify-center text-xs font-bold transition-transform duration-300"
          >
            {themeLight ? 'Light' : 'Dark'}
          </div>
        </div>
      </div>

      {/* Max Upload */}
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Max Upload Size (bytes)</label>
        <input
          type="number"
          value={maxUpload}
          onChange={(e) => setMaxUpload(Number(e.target.value))}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Allowed File Types */}
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Allowed File Types</label>
        <input
          type="text"
          value={fileTypes}
          onChange={(e) => setFileTypes(e.target.value)}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Notifications Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-gray-700 font-medium">Enable Notifications</span>
        <div
          onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
            notificationsEnabled ? 'bg-green-500 justify-end' : 'bg-gray-300 justify-start'
          }`}
        >
          <div
            className="w-7 h-7 rounded-full shadow-md bg-white flex items-center justify-center text-xs font-bold transition-transform duration-300"
          >
            {notificationsEnabled ? 'ON' : 'OFF'}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition-colors font-medium"
      >
        Save Settings
      </button>
    </div>
  );
};

export default AdminSettings;