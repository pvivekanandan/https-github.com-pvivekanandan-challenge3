import React from 'react';
import { LogoIcon } from './Icons';

const Workspace: React.FC = () => {
  return (
    <div className="flex flex-col h-screen font-sans animate-fade-in bg-background">
      <header className="flex items-center justify-between bg-secondary border-b border-border p-4 shadow-sm h-16 flex-shrink-0">
        <div className="flex items-center">
          <LogoIcon className="w-8 h-8 text-primary" />
          <span className="ml-3 text-2xl font-bold text-text-main">The Daily</span>
        </div>
        <div className="flex items-center">
          <img className="h-10 w-10 rounded-full" src="https://picsum.photos/100" alt="User Avatar" />
          <div className="ml-3">
            <p className="text-sm font-medium text-text-main">Jane Doe</p>
            <p className="text-xs text-text-secondary">Premium User</p>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto p-6 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-text-main">Welcome to Your Workspace</h1>
          <p className="text-text-secondary mt-2">A clean slate for your next big idea.</p>
        </div>
      </main>
    </div>
  );
};

export default Workspace;
