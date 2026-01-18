import { create } from "zustand";

interface SettingsState {
  serialPort: string;
  baudRate: string;
  autoSaveInterval: string;
  darkMode: boolean;

  setSerialPort: (v: string) => void;
  setBaudRate: (v: string) => void;
  setAutoSaveInterval: (v: string) => void;
  toggleDarkMode: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  serialPort: "COM3",
  baudRate: "115200",
  autoSaveInterval: "5",
  darkMode: false,

  setSerialPort: (v) => set({ serialPort: v }),
  setBaudRate: (v) => set({ baudRate: v }),
  setAutoSaveInterval: (v) => set({ autoSaveInterval: v }),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
}));
