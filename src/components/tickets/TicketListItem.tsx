import React from 'react';
import { Ticket } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { PriorityIcon } from '../common/PriorityIcon';
import { Avatar } from '../common/Avatar';
import { formatDate } from '../../utils/formatDate';
import { useTicketStore } from '../../store/ticketStore';

interface TicketListItemProps {
  ticket: Ticket;
  isSelected: boolean;
}

export const TicketListItem: React.FC<TicketListItemProps> = ({ ticket, isSelected }) => {
  const { setSelectedTicket } = useTicketStore();
  const [checked, setChecked] = React.useState(false);

  return (
    <div
      onClick={() => setSelectedTicket(ticket)}
      className={`px-4 py-3 border-b border-[#DDE6ED] cursor-pointer transition-all duration-150 group relative ${
        isSelected
          ? 'bg-[#EBF8FF] border-l-2 border-l-[#0044BB]'
          : 'bg-white hover:bg-[#F7FAFC] border-l-2 border-l-transparent'
      }`}
    >
      <div className="flex items-start gap-2">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={checked}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => setChecked(e.target.checked)}
          className="mt-0.5 w-3.5 h-3.5 rounded border-[#CBD5E0] text-[#0044BB] accent-[#0044BB] shrink-0 cursor-pointer"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Row 1: ID + Date */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold text-[#627D98]">{ticket.id}</span>
            <span className="text-[11px] text-[#9FB3C8] shrink-0">{formatDate(ticket.created_at)}</span>
          </div>

          {/* Row 2: Title */}
          <p
            className={`text-sm leading-snug mb-1.5 truncate font-medium ${
              isSelected ? 'text-[#0044BB]' : 'text-[#102A43]'
            }`}
          >
            {ticket.title}
          </p>

          {/* Row 3: Status + Priority + Avatars + Count */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <StatusBadge status={ticket.status} size="sm" />
            <PriorityIcon priority={ticket.priority} size={14} />

            {/* Assignee avatars */}
            <div className="flex -space-x-1 ml-auto">
              {ticket.assigned_avatar && (
                <Avatar initials={ticket.assigned_avatar} size="xs" />
              )}
              {ticket.reporter_avatar && ticket.reporter_avatar !== ticket.assigned_avatar && (
                <Avatar initials={ticket.reporter_avatar} size="xs" />
              )}
            </div>

            {/* Unread count */}
            {ticket.linked_tickets && (
              <span className="w-4 h-4 rounded-full bg-[#0044BB] text-white text-[9px] font-bold flex items-center justify-center">
                {ticket.linked_tickets}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
