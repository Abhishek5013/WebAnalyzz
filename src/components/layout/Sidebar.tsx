import React from 'react';
import {
  MessageSquare,
  Ticket,
  BarChart2,
  Settings,
  Bot,
  Layers,
  Zap,
  Clock,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTicketStore } from '../../store/ticketStore';

const NAV_ITEMS = [
  { id: 'tickets', icon: MessageSquare, label: 'Helpdesk', path: '/', module: 'tickets' as const },
  { id: 'live-chat', icon: Ticket, label: 'Live Chat', path: '/dashboard', module: 'live-chat' as const },
  { id: 'capacity', icon: BarChart2, label: 'Capacity', path: '/capacity', module: 'capacity' as const },
  { id: 'automations', icon: Zap, label: 'Automations', path: '/', module: 'tickets' as const },
  { id: 'history', icon: Clock, label: 'History', path: '/', module: 'tickets' as const },
  { id: 'bots', icon: Bot, label: 'Bots', path: '/', module: 'tickets' as const },
  { id: 'layers', icon: Layers, label: 'Layers', path: '/', module: 'tickets' as const },
];

export const Sidebar: React.FC = () => {
  const { setActiveModule } = useTicketStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (item: typeof NAV_ITEMS[0]) => {
    setActiveModule(item.module);
    navigate(item.path);
  };

  const isActive = (item: typeof NAV_ITEMS[0]) => {
    if (item.path === '/') return location.pathname === '/';
    return location.pathname.startsWith(item.path) && item.path !== '/';
  };

  return (
    <aside className="w-16 bg-[#0A1929] flex flex-col items-center py-4 shrink-0 z-20">
      {/* Logo */}
      <div className="w-9 h-9 bg-[#0044BB] rounded-xl flex items-center justify-center mb-5 shadow-lg shrink-0">
        <span className="text-white font-bold text-base select-none">C</span>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-0.5 flex-1 w-full px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);

          return (
            <button
              key={item.id}
              onClick={() => handleNav(item)}
              title={item.label}
              className={`relative w-full flex items-center justify-center py-2.5 rounded-xl transition-all duration-200 group ${
                active
                  ? 'bg-[#0044BB] text-white shadow-lg shadow-blue-900/30'
                  : 'text-[#7B9FBE] hover:bg-[#1A3A5C] hover:text-white'
              }`}
            >
              <Icon size={18} strokeWidth={1.5} />
              {/* Tooltip */}
              <span className="absolute left-full ml-3 px-2 py-1 bg-[#0D2137] border border-[#1A3A5C] text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-50 shadow-xl">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="flex flex-col gap-0.5 w-full px-2">
        <button
          title="Settings"
          className="w-full flex items-center justify-center py-2.5 rounded-xl text-[#7B9FBE] hover:bg-[#1A3A5C] hover:text-white transition-all duration-200 group relative"
        >
          <Settings size={18} strokeWidth={1.5} />
          <span className="absolute left-full ml-3 px-2 py-1 bg-[#0D2137] border border-[#1A3A5C] text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-50 shadow-xl">
            Settings
          </span>
        </button>

        {/* User avatar */}
        <div className="mt-3 mb-1 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-[#1A3A5C] cursor-pointer hover:ring-[#0044BB] transition-all">
            DA
          </div>
        </div>
      </div>
    </aside>
  );
};
