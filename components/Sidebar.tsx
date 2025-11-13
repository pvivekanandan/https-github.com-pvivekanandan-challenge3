import React from 'react';
import { App, AppID } from '../types';
import { LogoIcon } from './Icons';

interface SidebarProps {
  apps: App[];
  activeAppId: AppID;
  onAppSelect: (id: AppID) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ apps, activeAppId, onAppSelect }) => {
  return (
    <aside className="w-20 md:w-64 bg-secondary flex flex-col border-r border-border">
      <div className="flex items-center justify-center md:justify-start md:px-6 h-16 border-b border-border">
        <LogoIcon className="w-8 h-8 text-primary" />
        <span className="hidden md:inline ml-3 text-2xl font-bold text-text-main">The Daily</span>
      </div>
      <nav className="flex-1 px-2 md:px-4 py-4 space-y-2">
        {apps.map((app) => {
          if (app.href) {
            return (
              <a
                key={app.id}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-3 md:p-2 rounded-lg w-full transition-colors duration-200 text-text-secondary hover:bg-gray-700 hover:text-text-main"
              >
                <div className="flex-shrink-0">{app.icon}</div>
                <span className="hidden md:inline ml-4 font-medium">{app.name}</span>
              </a>
            );
          }
          return (
            <button
              key={app.id}
              onClick={() => onAppSelect(app.id)}
              className={`flex items-center p-3 md:p-2 rounded-lg w-full transition-colors duration-200 ${
                activeAppId === app.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-gray-700 hover:text-text-main'
              }`}
            >
              <div className="flex-shrink-0">{app.icon}</div>
              <span className="hidden md:inline ml-4 font-medium">{app.name}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border">
         <div className="flex items-center">
            <img className="h-10 w-10 rounded-full" src="https://picsum.photos/100" alt="User Avatar" />
            <div className="hidden md:inline ml-3">
              <p className="text-sm font-medium text-text-main">Jane Doe</p>
              <p className="text-xs text-text-secondary">Premium User</p>
            </div>
          </div>
      </div>
    </aside>
  );
};

export default Sidebar;
