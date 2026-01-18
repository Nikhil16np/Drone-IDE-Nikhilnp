import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaTh,
  FaCode,
  FaFolder,
  FaCog,
  FaBook,
} from "react-icons/fa";

interface SidebarItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const sidebarItems: SidebarItem[] = [
  { path: "/workspace", label: "Workspace", icon: <FaTh /> },
  { path: "/code-view", label: "Code View", icon: <FaCode /> },
  { path: "/project-manager", label: "Project Manager", icon: <FaFolder /> },
  { path: "/settings", label: "Settings", icon: <FaCog /> },
  { path: "/tutorials", label: "Tutorials", icon: <FaBook /> },
];

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-56 h-screen bg-gray-50 border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-700 tracking-wide">
          Workspace
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);

          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
