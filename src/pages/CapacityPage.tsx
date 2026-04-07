import React from 'react';

interface CapacityBarProps {
  label: string;
  current: number;
  max: number;
  color: string;
}

const CapacityBar: React.FC<CapacityBarProps> = ({ label, current, max, color }) => {
  const pct = Math.min((current / max) * 100, 100);
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-[#334E68]">{label}</span>
        <span className="text-xs text-[#9FB3C8]">{current} / {max}</span>
      </div>
      <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-[#9FB3C8]">0</span>
        <span className="text-[10px] text-[#9FB3C8]">{max}</span>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: number; delta?: string; positive?: boolean }> = ({
  label, value, delta, positive
}) => (
  <div className="bg-white rounded-xl p-5 border border-[#DDE6ED] shadow-sm">
    <p className="text-xs font-semibold text-[#9FB3C8] uppercase tracking-wider mb-2">{label}</p>
    <div className="flex items-end gap-2">
      <span className="text-3xl font-bold text-[#102A43]">{value}</span>
      {delta && (
        <span className={`text-xs font-medium mb-1 ${positive ? 'text-[#38A169]' : 'text-[#E53E3E]'}`}>
          {positive ? '↑' : '↓'} {delta}
        </span>
      )}
    </div>
  </div>
);

export const CapacityPage: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-[#F0F4F8]">
      <div className="max-w-4xl mx-auto px-6 py-6">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-[#102A43]">Helpdesk Capacity</h1>
          <p className="text-sm text-[#627D98] mt-0.5">Team workload and capacity overview</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Open Tickets" value={127} delta="12%" positive={false} />
          <StatCard label="Resolved Today" value={43} delta="8%" positive={true} />
          <StatCard label="Avg Response" value={24} delta="2h" />
          <StatCard label="CSAT Score" value={94} delta="3%" positive={true} />
        </div>

        {/* Capacity bars */}
        <div className="bg-white rounded-xl border border-[#DDE6ED] shadow-sm p-6 mb-6">
          <h2 className="text-sm font-bold text-[#102A43] mb-5 uppercase tracking-wider">
            Agent Capacity
          </h2>
          <CapacityBar label="Allie Harmon" current={2} max={3} color="#0044BB" />
          <CapacityBar label="Chris Sims" current={2} max={8} color="#0044BB" />
          <CapacityBar label="Brandon Butler" current={2} max={5} color="#38A169" />
          <CapacityBar label="Bas Slats" current={3} max={3} color="#E53E3E" />
          <CapacityBar label="Danny Amacher" current={0} max={5} color="#0044BB" />
          <CapacityBar label="Sarah Mitchell" current={0} max={8} color="#0044BB" />
        </div>

        {/* Queue breakdown */}
        <div className="bg-white rounded-xl border border-[#DDE6ED] shadow-sm p-6">
          <h2 className="text-sm font-bold text-[#102A43] mb-5 uppercase tracking-wider">
            Queue by Priority
          </h2>
          <CapacityBar label="Urgent" current={8} max={50} color="#E53E3E" />
          <CapacityBar label="High" current={23} max={50} color="#DD6B20" />
          <CapacityBar label="Medium" current={56} max={100} color="#0044BB" />
          <CapacityBar label="Low" current={40} max={100} color="#38A169" />
        </div>
      </div>
    </div>
  );
};
