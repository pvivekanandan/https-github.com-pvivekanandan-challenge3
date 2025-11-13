import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Sidebar from './components/Sidebar';
import { App, AppID } from './types';
import { DashboardIcon, StashIcon, TodoListIcon } from './components/Icons';
import DashboardApp from './apps/DashboardApp';

// Define the applications available in the sidebar
const apps: App[] = [
  {
    id: AppID.DASHBOARD,
    name: 'Dashboard',
    icon: <DashboardIcon className="w-6 h-6" />,
    component: DashboardApp,
  },
  {
    id: AppID.TODO_LIST,
    name: 'To-Do List',
    icon: <TodoListIcon className="w-6 h-6" />,
    href: 'https://pradeep-s-todo-list-702941781303.us-west1.run.app',
  },
  {
    id: AppID.STASH,
    name: 'Stash',
    icon: <StashIcon className="w-6 h-6" />,
    href: 'https://stash-personal-link-aggregator-702941781303.us-west1.run.app',
  },
];

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeAppId, setActiveAppId] = useState<AppID>(AppID.DASHBOARD);

  if (!hasEntered) {
    return <LandingPage onEnter={() => setHasEntered(true)} />;
  }

  const activeApp = apps.find((app) => app.id === activeAppId);
  const ActiveAppComponent = activeApp?.component;

  return (
    <div className="flex h-screen bg-background text-text-main font-sans">
      <Sidebar apps={apps} activeAppId={activeAppId} onAppSelect={setActiveAppId} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-end bg-secondary border-b border-border p-4 shadow-sm h-16 flex-shrink-0">
          <div className="flex items-center">
            <img className="h-10 w-10 rounded-full" src="https://picsum.photos/100" alt="User Avatar" />
            <div className="ml-3">
              <p className="text-sm font-medium text-text-main">Jane Doe</p>
              <p className="text-xs text-text-secondary">Premium User</p>
            </div>
          </div>
        </header>
        
        {/* Main content area for the selected app */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {ActiveAppComponent ? <ActiveAppComponent /> : <p>App not found.</p>}
        </main>
      </div>
    </div>
  );
};

export default App;