import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  todo: { label: 'To Do', className: 'bg-[#EBF8FF] text-[#3182CE]' },
  done: { label: 'Done', className: 'bg-[#E6FFFA] text-[#319795]' },
  in_progress: { label: 'In Progress', className: 'bg-[#EBF8FF] text-[#3182CE]' },
  in_queue: { label: 'In Queue', className: 'bg-[#FFFAF0] text-[#DD6B20]' },
  missed: { label: 'Missed', className: 'bg-[#FFF5F5] text-[#E53E3E]' },
  active: { label: 'Active', className: 'bg-[#F0FFF4] text-[#38A169]' },
  online: { label: 'Online', className: 'bg-[#F0FFF4] text-[#38A169]' },
  offline: { label: 'Offline', className: 'bg-[#F7FAFC] text-[#718096]' },
  unclaimed: { label: 'Unclaimed', className: 'bg-[#FFF5F5] text-[#E53E3E]' },
  inactive: { label: 'Inactive', className: 'bg-[#FFFAF0] text-[#DD6B20]' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  const config = STATUS_CONFIG[status] || { label: status, className: 'bg-gray-100 text-gray-600' };
  const textSize = size === 'sm' ? 'text-[11px]' : 'text-xs';
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full whitespace-nowrap ${textSize} ${padding} ${config.className}`}
    >
      {config.label}
    </span>
  );
};
