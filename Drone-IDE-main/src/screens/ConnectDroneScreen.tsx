import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

const AVAILABLE_DEVICES = ['Pluto X', 'PX-001', 'Astra Drone'];

export const ConnectDroneScreen: React.FC = () => {
  const navigate = useNavigate();
  const { selectedDevice, developerMode, isConnected, setDevice, setDeveloperMode, setConnection } = useStore();
  const [localDeveloperMode, setLocalDeveloperMode] = useState(developerMode);

  const handleConnect = () => {
    setConnection(true);
    navigate('/workspace');
  };

  const handleDeveloperModeToggle = (checked: boolean) => {
    setLocalDeveloperMode(checked);
    setDeveloperMode(checked);
  };

  return (
    <div className="h-screen w-screen bg-white flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Connect to Drone
        </h2>

        <div className="space-y-6">
          {/* Available Devices */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Available Devices
            </label>
            <select
              value={selectedDevice}
              onChange={(e) => setDevice(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {AVAILABLE_DEVICES.map((device) => (
                <option key={device} value={device}>
                  {device}
                </option>
              ))}
            </select>
          </div>

          {/* Developer Mode */}
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-gray-700">
              Developer Mode
            </label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localDeveloperMode}
                onChange={(e) => handleDeveloperModeToggle(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Connection Status */}
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                isConnected ? 'bg-green-500' : 'bg-red-500'
              }`}
            ></div>
            <span className="text-sm font-medium text-gray-700">
              {isConnected ? 'Connected' : 'Not Connected'}
            </span>
          </div>

          {/* Connect Button */}
          <button
            onClick={handleConnect}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Connect
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-between items-center px-8 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span>Made with</span>
          <span className="text-purple-500 font-bold">Visily</span>
        </div>
        <div className="flex items-center gap-2">
          <span>© 2025 Nexospark Blocks. Version 1.0.</span>
          <span className="text-gray-400">⚙️</span>
        </div>
      </div>
    </div>
  );
};



