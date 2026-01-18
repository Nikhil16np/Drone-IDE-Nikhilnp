import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { useStore } from '../store/useStore';
import { FaPlus, FaUpload, FaEdit, FaTrash, FaDownload, FaFile } from 'react-icons/fa';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';

export const ProjectManagerScreen: React.FC = () => {
  const { projects, addProject, deleteProject, updateProject } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      const now = dayjs();
      addProject({
        id: uuidv4(),
        name: newProjectName,
        updated: now.format('YYYY-MM-DD hh:mm A'),
      });
      setNewProjectName('');
      setShowModal(false);
    }
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteProject(id);
    }
  };

  const handleImportProject = () => {
    alert('Import functionality coming soon!');
  };

  const handleEditProject = (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (project) {
      const newName = prompt('Enter new project name:', project.name);
      if (newName && newName.trim()) {
        updateProject(id, {
          name: newName,
          updated: dayjs().format('YYYY-MM-DD hh:mm A'),
        });
      }
    }
  };

  const handleDownloadProject = (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (project) {
      const dataStr = JSON.stringify(project, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.name}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="h-screen w-screen bg-white flex overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-6 bg-white">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Project Manager</h1>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FaPlus />
                Create New Project
              </button>
              <button
                onClick={handleImportProject}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FaUpload />
                Import Project (JSON)
              </button>
            </div>
            
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-1">All Projects</h2>
            <p className="text-sm text-gray-600 mb-4">Manage your drone programming projects.</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-6">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Project Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Last Modified</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project) => (
                <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FaFile className="text-gray-400" />
                      <span className="text-gray-800">{project.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{project.updated}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEditProject(project.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                      <button
                        onClick={() => handleDownloadProject(project.id)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded"
                        title="Download"
                      >
                        <FaDownload />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Project</h2>
            <input
              type="text"
              placeholder="Project name..."
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowModal(false);
                  setNewProjectName('');
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProject}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};



