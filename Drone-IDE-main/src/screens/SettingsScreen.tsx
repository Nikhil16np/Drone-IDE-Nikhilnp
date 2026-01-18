import React, { useEffect, useState } from "react";
import { Sidebar } from "../components/Sidebar";
import { FaMoon } from "react-icons/fa";

export const SettingsScreen: React.FC = () => {
  const [serialPort, setSerialPort] = useState("COM3");
  const [baudRate, setBaudRate] = useState("115200");
  const [autoSave, setAutoSave] = useState("5");
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 p-10 overflow-y-auto text-gray-900 dark:text-gray-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Settings</h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Configure Nexospark Blocks to your liking and manage your drone device settings.
          </p>

          {/* Device Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-1">Device Settings</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Connection parameters for your drone.
            </p>

            <div className="mb-4">
              <label className="block text-sm mb-1">Serial Port</label>
              <select
                value={serialPort}
                onChange={(e) => setSerialPort(e.target.value)}
                className="w-full bg-gray-200 dark:bg-gray-700 rounded-md px-3 py-2"
              >
                <option>COM3</option>
                <option>COM4</option>
                <option>COM5</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm mb-1">Baud Rate</label>
              <select
                value={baudRate}
                onChange={(e) => setBaudRate(e.target.value)}
                className="w-full bg-gray-200 dark:bg-gray-700 rounded-md px-3 py-2"
              >
                <option>115200</option>
                <option>96500</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Wi-Fi SSID</label>
              <input
                value="DroneNet"
                disabled
                className="w-full bg-gray-200 dark:bg-gray-700 rounded-md px-3 py-2"
              />
            </div>
          </div>

          {/* App Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-1">App Settings</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              General application preferences.
            </p>

            {/* Dark Mode */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FaMoon />
                <span className="text-sm">Dark Mode</span>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 flex items-center rounded-full px-1 transition ${
                  darkMode ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full transition ${
                    darkMode ? "translate-x-6" : ""
                  }`}
                />
              </button>
            </div>

            {/* Auto Save */}
            <div>
              <label className="block text-sm mb-1">Auto-save Interval</label>
              <select
                value={autoSave}
                onChange={(e) => setAutoSave(e.target.value)}
                className="w-full bg-gray-200 dark:bg-gray-700 rounded-md px-3 py-2"
              >
                <option value="5">5 Minutes</option>
                <option value="10">10 Minutes</option>
                <option value="15">15 Minutes</option>
              </select>
            </div>
          </div>

          {/* App Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-1">App Actions</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Perform critical application actions.
            </p>

            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
                Firmware Update
              </button>
              <button className="border px-4 py-2 rounded-md">
                Restore Defaults
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-400 mt-10">
            © 2025 Nexospark Blocks. All rights reserved. Version 1.0.
          </p>
        </div>
      </div>
    </div>
  );
};
