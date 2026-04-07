import React, { useState } from 'react';
import { KPICard } from '../components/dashboard/KPICard';
import { AgentTable } from '../components/dashboard/AgentTable';
import { VisitorTable } from '../components/dashboard/VisitorTable';
import { SearchBar } from '../components/common/SearchBar';

type TabType = 'visitors' | 'agents';

export const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('agents');
  const [search, setSearch] = useState('');
  const [teamFilter, setTeamFilter] = useState('All Teams');

  return (
    <div className="flex-1 overflow-y-auto bg-[#F0F4F8]">
      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-[#102A43]">Live Chat Dashboard</h1>
          <p className="text-sm text-[#627D98] mt-0.5">Last 24 hours</p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-0 border-b border-[#DDE6ED] mb-6">
          {(['visitors', 'agents'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium capitalize border-b-2 transition-all -mb-px ${
                activeTab === tab
                  ? 'border-[#0044BB] text-[#0044BB]'
                  : 'border-transparent text-[#627D98] hover:text-[#334E68]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* KPI Cards row */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <KPICard
            value={5}
            label="Active"
            bgColor="#D1FAE5"
            textColor="#065F46"
            valueColor="#059669"
          />
          <KPICard
            value={2}
            label="In Queue"
            bgColor="#FEF3C7"
            textColor="#92400E"
            valueColor="#D97706"
          />
          <KPICard
            value={2}
            label="Missed"
            bgColor="#FFE4E6"
            textColor="#9F1239"
            valueColor="#F43F5E"
          />
          <KPICard
            value={24}
            label="Closed"
            bgColor="#FFFFFF"
            textColor="#627D98"
            valueColor="#102A43"
          />
          <KPICard
            value={12}
            label="Tickets Created"
            bgColor="#FFFFFF"
            textColor="#627D98"
            valueColor="#102A43"
          />
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={activeTab === 'agents' ? 'Search agents...' : 'Search visitors...'}
            className="w-64"
          />
          {activeTab === 'agents' && (
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-[#DDE6ED] rounded-lg bg-white text-[#334E68] focus:outline-none focus:ring-1 focus:ring-[#0044BB]"
            >
              <option>All Teams</option>
              <option>Support</option>
              <option>Sales</option>
            </select>
          )}
        </div>

        {/* Table */}
        {activeTab === 'agents' ? <AgentTable /> : <VisitorTable />}
      </div>
    </div>
  );
};
