import React, { useState } from 'react';
import { Mail, Eye, MoreHorizontal } from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import { TicketComposer } from './TicketComposer';
import { TicketMeta } from './TicketMeta';
import { Avatar } from '../common/Avatar';
import { formatDateTime } from '../../utils/formatDate';

export const TicketDetail: React.FC = () => {
  const { selectedTicket, isKBPanelOpen, toggleKBPanel } = useTicketStore();
  const [replyCount, setReplyCount] = useState(2);

  if (!selectedTicket) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#F0F4F8]">
        <div className="flex flex-col items-center gap-3 text-[#9FB3C8]">
          <div className="w-16 h-16 rounded-full bg-[#EDF2F7] flex items-center justify-center">
            <Mail size={24} className="text-[#CBD5E0]" />
          </div>
          <p className="text-sm font-medium">Select a ticket to view</p>
        </div>
      </div>
    );
  }

  const handleSend = (message: string) => {
    setReplyCount((c) => c + 1);
  };

  return (
    <div className="flex flex-1 min-w-0 overflow-hidden">
      {/* Main detail area */}
      <div className="flex flex-col flex-1 min-w-0 bg-white overflow-hidden">
        {/* Ticket header */}
        <div className="px-5 py-3 border-b border-[#DDE6ED] bg-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-semibold text-[#102A43] mb-1 truncate">
                {selectedTicket.title}
              </h1>
              <div className="flex items-center gap-2 text-xs text-[#9FB3C8] flex-wrap">
                <span className="text-[#9FB3C8]">
                  ⚡ {selectedTicket.id} ({selectedTicket.id.replace(/\D/g, '0') + '18'})
                </span>
                <span>|</span>
                <span>Created {formatDateTime(selectedTicket.created_at)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 text-xs text-[#9FB3C8]">
                <Mail size={13} />
              </div>
              <div className="flex items-center gap-1 text-xs text-[#9FB3C8]">
                <Eye size={13} />
                <span>{replyCount}</span>
              </div>
              <div className="flex -space-x-1.5">
                {selectedTicket.assigned_avatar && (
                  <Avatar initials={selectedTicket.assigned_avatar} size="sm" />
                )}
                {selectedTicket.reporter_avatar && selectedTicket.reporter_avatar !== selectedTicket.assigned_avatar && (
                  <Avatar initials={selectedTicket.reporter_avatar} size="sm" />
                )}
              </div>
              <button className="text-[#9FB3C8] hover:text-[#627D98] transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-[#FAFBFC]">
          {selectedTicket.replies?.map((reply) => (
            <div key={reply.id} className="bg-white rounded-lg border border-[#DDE6ED] shadow-sm overflow-hidden">
              {/* Reply header */}
              <div className="flex items-start justify-between px-4 py-3 border-b border-[#DDE6ED] bg-[#FAFBFC]">
                <div className="flex items-center gap-2">
                  <Avatar initials={reply.author_avatar || reply.author.slice(0, 2)} size="sm" />
                  <div>
                    <span className="text-sm font-semibold text-[#102A43]">{reply.author}</span>
                    <p className="text-xs text-[#9FB3C8]">
                      To Danny Amacher &lt;danny@capacity.com&gt;
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#9FB3C8]">
                    {formatDateTime(reply.created_at)}
                  </span>
                  <button className="text-[#9FB3C8] hover:text-[#627D98]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Reply body */}
              <div className="px-4 py-3">
                <p className="text-sm text-[#334E68] leading-relaxed">{reply.content}</p>

                {/* Attachments */}
                {reply.attachments && reply.attachments.length > 0 && (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {reply.attachments.map((att, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-2 bg-[#F7FAFC] border border-[#DDE6ED] rounded-lg hover:border-[#0044BB] cursor-pointer transition-colors group"
                      >
                        <div className="w-8 h-8 bg-[#EBF8FF] rounded flex items-center justify-center">
                          <span className="text-[10px] text-[#0044BB] font-bold">PNG</span>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#334E68] group-hover:text-[#0044BB]">
                            {att.name}
                          </p>
                          <p className="text-[10px] text-[#9FB3C8]">{att.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {(!selectedTicket.replies || selectedTicket.replies.length === 0) && (
            <div className="flex flex-col items-center justify-center py-12 text-[#9FB3C8]">
              <MessageSquareIcon />
              <p className="text-sm mt-2">No replies yet. Be the first to reply.</p>
            </div>
          )}
        </div>

        {/* Composer */}
        <TicketComposer onSend={handleSend} onAddToKB={toggleKBPanel} />
      </div>

      {/* Meta panel */}
      <TicketMeta ticket={selectedTicket} />
    </div>
  );
};

const MessageSquareIcon: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#CBD5E0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
