import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { SecondarySidebar } from '../components/layout/SecondarySidebar';
import { useTicketStore } from '../store/ticketStore';

export const AppLayout: React.FC = () => {
  const { activeModule } = useTicketStore();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F0F4F8]">
      {/* Far-left icon sidebar */}
      <Sidebar />

      {/* Secondary nav sidebar (hidden on capacity page) */}
      {activeModule !== 'capacity' && <SecondarySidebar />}

      {/* Main content */}
      <main className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};
