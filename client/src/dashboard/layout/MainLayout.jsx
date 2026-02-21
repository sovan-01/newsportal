import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen w-full flex" style={{backgroundColor: '#5f6f86'}}>
      {/* SIDEBAR */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* MAIN CONTENT */}
      <div className="flex-1 min-h-screen bg-slate-600 lg:ml-[250px]">
        {/* HEADER */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* PAGE CONTENT */}
        <main className="min-h-screen bg-slate-600 p-3 md:p-6 pt-[70px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
