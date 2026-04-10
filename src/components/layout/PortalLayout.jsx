import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import useStore from '../../store/useStore';
import { clsx } from 'clsx';

const PortalLayout = () => {
  const { isSidebarOpen } = useStore();

  return (
    <div className="min-h-screen bg-bg-primary flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className={clsx(
        "flex-1 transition-all duration-300 p-8 pt-6",
        isSidebarOpen ? "ml-64" : "ml-0"
      )}>
        {/* Page Container */}
        <div className="max-w-7xl mx-auto">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default PortalLayout;
