import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const LoadingScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/connect');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-screen bg-white flex flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          Loading workspace...
        </h1>
      </div>
      <div className="absolute bottom-4 left-0 right-0 flex justify-between items-center px-8 text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <span>Made with</span>
          <span className="text-purple-500 font-bold">Visily</span>
        </div>
        <div>
          <span>Powered by Nexospark Blocks</span>
        </div>
      </div>
    </div>
  );
};



