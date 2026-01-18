import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { LoadingScreen } from "./screens/LoadingScreen";
import { ConnectDroneScreen } from "./screens/ConnectDroneScreen";
import { WorkspaceScreen } from "./screens/WorkspaceScreen";
import { ProjectManagerScreen } from "./screens/ProjectManagerScreen";
import CodeViewScreen from "./screens/CodeViewScreen";
import { SettingsScreen } from "./screens/SettingsScreen";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoadingScreen />} />
        <Route path="/connect" element={<ConnectDroneScreen />} />
        <Route path="/workspace" element={<WorkspaceScreen />} />
        <Route path="/code-view" element={<CodeViewScreen />} />
        <Route path="/project-manager" element={<ProjectManagerScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
