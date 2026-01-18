# Nexospark Blocks - Drone IDE Frontend

A modern, cross-platform Drone Programming IDE built with React, TypeScript, Vite, and Electron.

## 🚀 Features

- **Block-based Programming**: Visual drag-and-drop coding using Blockly
- **Code Preview**: View generated C++ and Python code with Monaco Editor
- **Project Management**: Create, edit, and manage drone projects
- **Live Telemetry**: Real-time drone data visualization (mock data)
- **Settings Management**: Configure device and app settings
- **Tutorials**: Interactive learning resources
- **Desktop App**: Runs as a native desktop application using Electron

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite** - Build tool and dev server
- **Electron** - Desktop application framework
- **Tailwind CSS** - Styling
- **Blockly** - Block-based programming
- **Monaco Editor** - Code editor
- **React Router** - Navigation
- **Zustand** - State management
- **React Icons** - Icon library

## 📦 Installation

```bash
npm install
```

## 🏃 Running the Application

### Option 1: Browser Mode (Development)

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Option 2: Electron Desktop App (Recommended)

**Development Mode (with hot reload):**
```bash
npm run electron:dev
```

This starts both the Vite dev server and Electron, with automatic reloading.

**Production Mode:**
```bash
npm run build
npm run electron
```

## 🏗️ Building for Production

### Build React App
```bash
npm run build
```

### Package Electron App
```bash
# Create distributable packages
npm run electron:build

# Or create unpacked directory (for testing)
npm run electron:pack
```

The packaged apps will be in the `release/` directory.

## 📁 Project Structure

```
src/
├── components/          # Reusable components (Sidebar, Footer)
├── screens/            # Screen components
│   ├── LoadingScreen.tsx
│   ├── ConnectDroneScreen.tsx
│   ├── WorkspaceScreen.tsx
│   ├── CodeViewScreen.tsx
│   ├── ProjectManagerScreen.tsx
│   ├── SettingsScreen.tsx
│   └── TutorialsScreen.tsx
├── store/              # Zustand state management
│   └── useStore.ts
├── data/               # Mock data
│   ├── mockProjects.ts
│   └── mockTutorials.ts
├── App.tsx             # Main app with routing
└── main.tsx            # Entry point

electron/
├── main.js             # Electron main process
└── preload.js         # Preload script (security bridge)
```

## 🎯 Screen Navigation Flow

1. **Loading Screen** (`/`) → Auto-redirects to Connect after 2s
2. **Connect to Drone** (`/connect`) → Connect to drone device
3. **Workspace** (`/workspace`) → Main IDE with Blockly canvas
4. **Code View** (`/code-view`) → Generated code preview
5. **Project Manager** (`/project-manager`) → Manage projects
6. **Settings** (`/settings`) → App and device settings
7. **Tutorials** (`/tutorials`) → Learning resources

## 🔌 Backend Integration (TODO)

The following features are ready for backend integration:

- Device connection: `// TODO: Fetch available devices from backend`
- Code upload: `// TODO: Send code to backend for upload`
- Live telemetry: `// TODO: Receive live telemetry via WebSocket`
- Firmware update: `// TODO: Perform firmware update through Node backend`

## 📝 Notes

- All data is currently mocked for frontend-only development
- Settings and projects are persisted in localStorage
- Blockly workspace supports drag-and-drop block programming
- Monaco Editor provides syntax highlighting for C++ and Python
- Electron app runs as a native desktop application

## 🎨 Design

The UI follows a clean, minimal design inspired by VS Code and Arduino IDE, with:
- White background for content areas
- Blue primary buttons
- Gray navigation sidebar
- Color-coded block categories

## 📄 License

© 2025 Nexospark Blocks. All rights reserved. Version 1.0.
