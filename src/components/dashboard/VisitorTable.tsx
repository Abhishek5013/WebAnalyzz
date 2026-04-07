import React from 'react';
import { MOCK_VISITORS } from '../../data/mockData';
import { StatusBadge } from '../common/StatusBadge';
import { Avatar } from '../common/Avatar';

export const VisitorTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-[#DDE6ED] overflow-hidden shadow-sm">
      {/* Header */}
      <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-4 py-2.5 bg-[#FAFBFC] border-b border-[#DDE6ED]">
        <div className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider w-20">Status</div>
        <div className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider">Visitor</div>
        <div className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider">Page / Source</div>
        <div className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider">Concierge</div>
        <div className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider w-8"></div>
      </div>

      {MOCK_VISITORS.map((visitor) => (
        <div
          key={visitor.id}
          className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-4 px-4 py-3 border-b border-[#DDE6ED] last:border-b-0 items-center hover:bg-[#F7FAFC] transition-colors cursor-pointer"
        >
          <div className="w-20">
            <StatusBadge status={visitor.status} size="sm" />
          </div>

          <div className="min-w-0">
            <p className="text-sm text-[#334E68] truncate font-medium">{visitor.email}</p>
          </div>

          <div className="min-w-0">
            <p className="text-sm text-[#0044BB] truncate hover:underline cursor-pointer">
              {visitor.page}
            </p>
            {visitor.source && (
              <p className="text-xs text-[#9FB3C8]">{visitor.source}</p>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {visitor.assignee_avatar ? (
              <>
                <div className="w-2 h-2 rounded-full bg-[#0044BB]" />
                <Avatar initials={visitor.assignee_avatar} size="xs" />
                <span className="text-xs text-[#627D98]">{visitor.assignee}</span>
              </>
            ) : (
              <span className="text-xs text-[#9FB3C8]">—</span>
            )}
          </div>

          <div className="w-8 flex items-center justify-center">
            <button className="p-1 text-[#9FB3C8] hover:text-[#627D98] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
