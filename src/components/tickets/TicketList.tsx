import React from 'react';
import { SlidersHorizontal, ChevronDown, Plus } from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import { SearchBar } from '../common/SearchBar';
import { TicketListItem } from './TicketListItem';

export const TicketList: React.FC = () => {
  const {
    selectedTicket,
    searchQuery,
    setSearchQuery,
    openCreateModal,
    filteredTickets,
    activeView,
  } = useTicketStore();

  const tickets = filteredTickets();

  return (
    <div className="w-[300px] bg-white border-r border-[#DDE6ED] flex flex-col shrink-0 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#DDE6ED] bg-white">
        <div className="flex items-center justify-between mb-3">
          <button className="flex items-center gap-1 text-sm font-semibold text-[#102A43] hover:text-[#0044BB] transition-colors">
            <span>My Tickets</span>
            <ChevronDown size={13} className="text-[#627D98]" />
          </button>
          <div className="flex items-center gap-1">
            <button className="p-1 text-[#627D98] hover:text-[#334E68] hover:bg-[#F7FAFC] rounded transition-colors">
              <SlidersHorizontal size={14} />
            </button>
            <button
              onClick={openCreateModal}
              className="flex items-center gap-1 px-2 py-1 text-xs bg-[#0044BB] text-white rounded-md hover:bg-[#003399] transition-colors"
            >
              <Plus size={12} />
              New
            </button>
          </div>
        </div>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search tickets"
          className="w-full"
        />
      </div>

      {/* Ticket count */}
      <div className="px-4 py-2 flex items-center justify-between bg-[#F7FAFC] border-b border-[#DDE6ED]">
        <span className="text-[11px] text-[#9FB3C8] font-medium uppercase tracking-wide">
          {activeView}
        </span>
        <span className="text-[11px] text-[#9FB3C8]">{tickets.length} tickets</span>
      </div>

      {/* Ticket list */}
      <div className="flex-1 overflow-y-auto">
        {tickets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-[#9FB3C8] gap-2">
            <span className="text-3xl">📋</span>
            <p className="text-sm">No tickets found</p>
          </div>
        ) : (
          tickets.map((ticket, i) => (
            <TicketListItem
              key={`${ticket.id}-${i}`}
              ticket={ticket}
              isSelected={selectedTicket?.id === ticket.id && selectedTicket?.title === ticket.title}
            />
          ))
        )}
      </div>
    </div>
  );
};
