import React from 'react';
import { TicketList } from '../components/tickets/TicketList';
import { TicketDetail } from '../components/tickets/TicketDetail';
import { TicketModal } from '../components/tickets/TicketModal';
import { KnowledgeBasePanel } from '../components/knowledge/KnowledgeBasePanel';
import { useTicketStore } from '../store/ticketStore';

export const TicketsPage: React.FC = () => {
  const { isKBPanelOpen } = useTicketStore();

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden relative">
      {/* Ticket list column */}
      <TicketList />

      {/* Ticket detail area */}
      <div className="flex flex-1 min-w-0 overflow-hidden">
        <TicketDetail />
      </div>

      {/* KB Panel slides in from right */}
      <KnowledgeBasePanel />

      {/* Backdrop when KB panel is open */}
      {isKBPanelOpen && (
        <div
          className="absolute inset-0 bg-black/10 z-20"
          onClick={() => useTicketStore.getState().toggleKBPanel()}
        />
      )}

      {/* Create ticket modal */}
      <TicketModal />
    </div>
  );
};
