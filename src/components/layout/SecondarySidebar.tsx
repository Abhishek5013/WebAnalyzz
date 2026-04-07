import React from 'react';
import { ChevronDown, Plus, Grid3x3 } from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import { TICKET_VIEWS } from '../../data/mockData';

const LIVE_CHAT_VIEWS = [
  { label: 'Dashboard', count: null },
  { label: 'My Chats', count: null },
  { label: 'Supervised Chats', count: 27 },
  { label: 'Closed', count: null },
];

export const SecondarySidebar: React.FC = () => {
  const { activeModule, activeView, setActiveView, openCreateModal } = useTicketStore();

  if (activeModule === 'capacity') return null;

  return (
    <aside className="w-[220px] bg-white border-r border-[#DDE6ED] flex flex-col shrink-0 overflow-hidden">
      {activeModule === 'tickets' && (
        <>
          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-[#DDE6ED]">
            <button className="flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#0044BB] transition-colors">
              <span>My Tickets</span>
              <ChevronDown size={14} className="text-[#627D98]" />
            </button>
            <div className="flex items-center gap-1">
              <button
                onClick={openCreateModal}
                className="w-6 h-6 rounded-md bg-[#EBF8FF] text-[#0044BB] flex items-center justify-center hover:bg-[#0044BB] hover:text-white transition-all"
                title="New Ticket"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Ticket Views Section */}
          <div className="px-3 py-2">
            <div className="flex items-center justify-between px-1 mb-1">
              <span className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider">
                Ticket Views
              </span>
            </div>
            <nav className="flex flex-col gap-0.5">
              {TICKET_VIEWS.map((view) => {
                const isActive = activeView === view.label;
                return (
                  <button
                    key={view.label}
                    onClick={() => setActiveView(view.label)}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-sm transition-all duration-150 text-left ${
                      isActive
                        ? 'bg-[#EBF8FF] text-[#0044BB] font-medium'
                        : 'text-[#486581] hover:bg-[#F7FAFC] hover:text-[#334E68]'
                    }`}
                  >
                    <span>{view.label}</span>
                    <span
                      className={`text-xs font-medium ${
                        isActive ? 'text-[#0044BB]' : 'text-[#9FB3C8]'
                      }`}
                    >
                      {view.count.toLocaleString()}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Divider */}
          <div className="mx-3 border-t border-[#DDE6ED] my-2" />

          {/* Live Chat Section */}
          <div className="px-3 py-1">
            <div className="flex items-center gap-1 px-1 mb-1">
              <span className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider">
                Live Chat
              </span>
            </div>
            <button className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-sm text-[#486581] hover:bg-[#F7FAFC] transition-all">
              <span>Dashboard</span>
              <span className="text-xs text-[#9FB3C8]">5</span>
            </button>
          </div>

          {/* Divider */}
          <div className="mx-3 border-t border-[#DDE6ED] my-2" />

          {/* Boards Section */}
          <div className="px-3 py-1">
            <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-[#486581] hover:bg-[#F7FAFC] transition-all">
              <Grid3x3 size={14} className="text-[#9FB3C8]" />
              <span>BOARDS</span>
            </button>
          </div>
        </>
      )}

      {activeModule === 'live-chat' && (
        <>
          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-[#DDE6ED]">
            <span className="text-sm font-semibold text-[#102A43]">Live Chat</span>
            <button className="w-6 h-6 rounded-md bg-[#EBF8FF] text-[#0044BB] flex items-center justify-center hover:bg-[#0044BB] hover:text-white transition-all">
              <Plus size={14} />
            </button>
          </div>

          {/* Views */}
          <div className="px-3 py-2">
            <div className="px-1 mb-1">
              <span className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider">
                Live Chat
              </span>
            </div>
            <nav className="flex flex-col gap-0.5">
              {LIVE_CHAT_VIEWS.map((view) => {
                const isActive = activeView === view.label;
                return (
                  <button
                    key={view.label}
                    onClick={() => setActiveView(view.label)}
                    className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-sm transition-all ${
                      isActive
                        ? 'bg-[#EBF8FF] text-[#0044BB] font-medium'
                        : 'text-[#486581] hover:bg-[#F7FAFC]'
                    }`}
                  >
                    <span>{view.label}</span>
                    {view.count && (
                      <span className="text-xs text-[#9FB3C8]">{view.count}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mx-3 border-t border-[#DDE6ED] my-2" />

          <div className="px-3 py-1">
            <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-[#486581] hover:bg-[#F7FAFC] transition-all">
              <Grid3x3 size={14} className="text-[#9FB3C8]" />
              <span>BOARDS</span>
            </button>
          </div>
        </>
      )}

      {/* Search at bottom */}
      <div className="mt-auto px-3 py-3 border-t border-[#DDE6ED]">
        <button className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F7FAFC] text-[#9FB3C8] text-sm hover:bg-[#EDF2F7] transition-all">
          <span>Search Capacity...</span>
        </button>
      </div>
    </aside>
  );
};
