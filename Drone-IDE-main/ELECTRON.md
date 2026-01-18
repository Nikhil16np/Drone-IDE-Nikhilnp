# Nexospark Blocks - Electron Desktop App

## Running the App

### Development Mode (with Hot Reload)

```bash
npm run electron:dev
```

This will:
1. Start the Vite dev server on `http://localhost:5173`
2. Wait for the server to be ready
3. Launch Electron and load the app from the dev server

### Production Build

```bash
# Build the React app
npm run build

# Run Electron with built files
npm run electron
```

### Package for Distribution

```bash
# Create distributable packages
npm run electron:build

# Or create unpacked directory (for testing)
npm run electron:pack
```

## Project Structure

```
.
├── electron/
│   ├── main.js          # Electron main process
│   └── preload.js       # Preload script (security bridge)
├── src/                 # React app source
├── dist/                # Built React app (after npm run build)
└── release/             # Packaged Electron apps (after electron:build)
```

## Notes

- The app runs as a desktop application using Electron
- In development, it connects to the Vite dev server for hot reload
- In production, it loads from the built `dist` folder
- DevTools are automatically opened in development mode
- The app window is 1400x900 with minimum size 1200x800

## Building for Different Platforms

The `electron-builder` configuration supports:
- **macOS**: Creates `.dmg` or `.app` bundle
- **Windows**: Creates `.exe` installer (NSIS)
- **Linux**: Creates `.AppImage` or `.deb` package

Run `npm run electron:build` and it will create packages for your current platform.



