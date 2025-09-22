import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export const DashboardLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* The Sidebar is part of the layout and always visible */}
      <Sidebar />
      
      {/* The Outlet is where nested routes will be rendered */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;