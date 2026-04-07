import React, { useState } from 'react';
import { MOCK_AGENTS } from '../../data/mockData';
import { Avatar } from '../common/Avatar';
import { ToggleSwitch } from '../common/ToggleSwitch';
import { ChevronDown } from 'lucide-react';

export const AgentTable: React.FC = () => {
  const [agents, setAgents] = useState(MOCK_AGENTS);
  const [sortField, setSortField] = useState<string>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const toggleStatus = (id: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === 'online' ? 'offline' : 'online' } : a
      )
    );
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const sorted = [...agents].sort((a, b) => {
    const dir = sortDir === 'asc' ? 1 : -1;
    if (sortField === 'name') return a.name.localeCompare(b.name) * dir;
    if (sortField === 'active_chats') return (a.active_chats - b.active_chats) * dir;
    if (sortField === 'status') return a.status.localeCompare(b.status) * dir;
    return 0;
  });

  const SortBtn: React.FC<{ field: string; children: React.ReactNode }> = ({ field, children }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider hover:text-[#627D98] transition-colors"
    >
      {children}
      <ChevronDown
        size={10}
        className={`transition-transform ${
          sortField === field && sortDir === 'desc' ? 'rotate-180' : ''
        } ${sortField === field ? 'text-[#0044BB]' : ''}`}
      />
    </button>
  );

  return (
    <div className="bg-white rounded-xl border border-[#DDE6ED] overflow-hidden shadow-sm">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-4 py-2.5 bg-[#FAFBFC] border-b border-[#DDE6ED] items-center">
        <SortBtn field="name">Agent / Chat Limit</SortBtn>
        <SortBtn field="active_chats">Active Chats</SortBtn>
        <div className="text-[10px] font-semibold text-[#9FB3C8] uppercase tracking-wider w-16 text-center">···  12</div>
        <SortBtn field="status">Status</SortBtn>
      </div>

      {/* Table rows */}
      {sorted.map((agent) => (
        <div
          key={agent.id}
          className="grid grid-cols-[1fr_auto_auto_auto] gap-4 px-4 py-3 border-b border-[#DDE6ED] last:border-b-0 items-center hover:bg-[#F7FAFC] transition-colors"
        >
          {/* Agent name + limit */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Avatar initials={agent.avatar || ''} size="sm" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#102A43] truncate">{agent.name}</p>
              <p className="text-xs text-[#9FB3C8]">Chat limit: {agent.chat_limit}</p>
            </div>
          </div>

          {/* Active chats - small bar visualization */}
          <div className="flex items-center gap-2 w-24">
            <div className="flex gap-0.5">
              {Array.from({ length: agent.chat_limit }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-4 rounded-sm ${
                    i < agent.active_chats ? 'bg-[#0044BB]' : 'bg-[#E2E8F0]'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-[#334E68]">{agent.active_chats}</span>
          </div>

          {/* Placeholder dots */}
          <div className="w-16 text-center text-[#CBD5E0] text-xs">—</div>

          {/* Status toggle */}
          <div className="flex items-center gap-2">
            <ToggleSwitch
              checked={agent.status === 'online'}
              onChange={() => toggleStatus(agent.id)}
              size="sm"
            />
            <span
              className={`text-xs font-medium ${
                agent.status === 'online' ? 'text-[#38A169]' : 'text-[#9FB3C8]'
              }`}
            >
              {agent.status === 'online' ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
