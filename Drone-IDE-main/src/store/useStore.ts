import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface DroneTelemetry {
  pitch: number;
  roll: number;
  yaw: number;
  battery: number;
  altitude: number;
}

export interface Project {
  id: string;
  name: string;
  updated: string;
}

export interface Settings {
  serialPort: string;
  baudRate: string;
  wifiSSID: string;
  darkMode: boolean;
  autoSaveInterval: string;
}

interface AppState {
  // Connection state
  isConnected: boolean;
  selectedDevice: string;
  developerMode: boolean;
  setConnection: (connected: boolean) => void;
  setDevice: (device: string) => void;
  setDeveloperMode: (mode: boolean) => void;

  // Telemetry
  telemetry: DroneTelemetry;
  updateTelemetry: (data: Partial<DroneTelemetry>) => void;

  // Projects
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Settings
  settings: Settings;
  updateSettings: (settings: Partial<Settings>) => void;

  // Console logs
  consoleLogs: Array<{ id: string; message: string; type: 'info' | 'warning' | 'error'; timestamp: string }>;
  addConsoleLog: (message: string, type?: 'info' | 'warning' | 'error') => void;

  // Generated code
  generatedCode: { cpp: string; python: string };
  setGeneratedCode: (cpp: string, python: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Connection state
      isConnected: false,
      selectedDevice: 'Pluto X',
      developerMode: false,
      setConnection: (connected) => set({ isConnected: connected }),
      setDevice: (device) => set({ selectedDevice: device }),
      setDeveloperMode: (mode) => set({ developerMode: mode }),

      // Telemetry
      telemetry: {
        pitch: 5.2,
        roll: 1.8,
        yaw: 92.5,
        battery: 85,
        altitude: 1.5,
      },
      updateTelemetry: (data) =>
        set((state) => ({
          telemetry: { ...state.telemetry, ...data },
        })),

      // Projects
      projects: [
        { id: '1', name: 'Drone Delivery Logistics', updated: '2024-07-28 10:30 AM' },
        { id: '2', name: 'Automated Crop Monitoring', updated: '2024-07-25 02:15 PM' },
        { id: '3', name: 'Traffic Surveillance System', updated: '2024-07-20 09:00 AM' },
        { id: '4', name: 'Search and Rescue Bot', updated: '2024-07-18 04:45 PM' },
        { id: '5', name: 'Indoor Navigation Challenge', updated: '2024-07-15 11:00 AM' },
        { id: '6', name: 'Obstacle Avoidance System', updated: '2024-07-12 01:30 PM' },
        { id: '7', name: 'Environmental Data Collection', updated: '2024-07-10 08:00 AM' },
        { id: '8', name: 'Mapping and Survey Drone', updated: '2024-07-05 03:00 PM' },
        { id: '9', name: 'Automated Inspection Routine', updated: '2024-07-01 10:00 AM' },
        { id: '10', name: 'Personalized Delivery Route', updated: '2024-06-28 01:00 PM' },
      ],
      addProject: (project) =>
        set((state) => ({
          projects: [...state.projects, project],
        })),
      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),
      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),

      // Settings
      settings: {
        serialPort: 'COM3 (Default)',
        baudRate: '115200 (Recommended)',
        wifiSSID: 'DroneNet',
        darkMode: false,
        autoSaveInterval: '5 Minutes (Default)',
      },
      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),

      // Console logs
      consoleLogs: [
        { id: '1', message: 'Drone connected to Port COM3.', type: 'info', timestamp: '10:00:15' },
        { id: '2', message: 'Firmware version 2.1.0 detected.', type: 'info', timestamp: '10:00:18' },
        { id: '3', message: 'Initializing sensors...', type: 'info', timestamp: '10:00:20' },
        { id: '4', message: 'Low signal strength detected. Consider moving closer.', type: 'warning', timestamp: '10:00:35' },
        { id: '5', message: 'Program uploaded successfully. Waiting for start command...', type: 'info', timestamp: '10:01:02' },
        { id: '6', message: 'Motor 2 failure. Please check drone hardware.', type: 'error', timestamp: '10:01:30' },
      ],
      addConsoleLog: (message, type = 'info') =>
        set((state) => {
          const now = new Date();
          const timestamp = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
          return {
            consoleLogs: [
              ...state.consoleLogs,
              {
                id: Date.now().toString(),
                message,
                type,
                timestamp,
              },
            ],
          };
        }),

      // Generated code
      generatedCode: {
        cpp: `#include <DroneController.h>
#include <SensorManager.h>

#define LED_PIN 13
#define TAKEOFF_ALTITUDE 1.5

DroneController drone;
SensorManager sensors;

void setup() {
  Serial.begin(115200);
  drone.begin();
  sensors.begin();
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  // Take off
  drone.takeOff(TAKEOFF_ALTITUDE);
  delay(2000);
  
  // Maintain altitude
  float currentAltitude = sensors.getAltitude();
  if (currentAltitude < TAKEOFF_ALTITUDE - 0.2) {
    drone.moveUp(0.2);
  } else if (currentAltitude > TAKEOFF_ALTITUDE + 0.2) {
    drone.moveDown(0.2);
  }
  
  // Example: Move forward
  drone.moveForward(10);
  delay(1000);
  
  // Basic obstacle avoidance (simulated)
  float distance = sensors.getDistance();
  if (distance < 50) {
    drone.moveBackward(10);
    drone.turnLeft(90);
  }
  
  // Function to land the drone safely
  drone.land();
  delay(1000);
}`,
        python: `from drone_controller import DroneController
from sensor_manager import SensorManager

LED_PIN = 13
TAKEOFF_ALTITUDE = 1.5

drone = DroneController()
sensors = SensorManager()

def setup():
    drone.begin()
    sensors.begin()
    # GPIO setup for LED

def loop():
    # Take off
    drone.take_off(TAKEOFF_ALTITUDE)
    time.sleep(2)
    
    # Maintain altitude
    current_altitude = sensors.get_altitude()
    if current_altitude < TAKEOFF_ALTITUDE - 0.2:
        drone.move_up(0.2)
    elif current_altitude > TAKEOFF_ALTITUDE + 0.2:
        drone.move_down(0.2)
    
    # Example: Move forward
    drone.move_forward(10)
    time.sleep(1)
    
    # Basic obstacle avoidance (simulated)
    distance = sensors.get_distance()
    if distance < 50:
        drone.move_backward(10)
        drone.turn_left(90)
    
    # Function to land the drone safely
    drone.land()
    time.sleep(1)

if __name__ == "__main__":
    setup()
    while True:
        loop()`,
      },
      setGeneratedCode: (cpp, python) =>
        set({ generatedCode: { cpp, python } }),
    }),
    {
      name: 'nexospark-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        projects: state.projects,
        settings: state.settings,
      }),
    }
  )
);

