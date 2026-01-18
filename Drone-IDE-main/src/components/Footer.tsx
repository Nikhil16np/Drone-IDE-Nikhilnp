import React from 'react';

export const Footer: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 flex justify-between items-center text-xs text-gray-500">
      <div className="flex items-center gap-1">
        <span>Made with</span>
        <span className="text-purple-500 font-bold">Visily</span>
      </div>
      <div className="text-center flex-1">
        <span>© 2025 Nexospark Blocks. All rights reserved. Version 1.0.</span>
      </div>
    </div>
  );
};



