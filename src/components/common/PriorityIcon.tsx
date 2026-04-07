import React from 'react';

interface PriorityIconProps {
  priority: string;
  size?: number;
}

export const PriorityIcon: React.FC<PriorityIconProps> = ({ priority, size = 16 }) => {
  const configs: Record<string, { color: string; symbol: string; title: string }> = {
    urgent: { color: '#E53E3E', symbol: '↑↑', title: 'Urgent' },
    high: { color: '#DD6B20', symbol: '↑', title: 'High' },
    medium: { color: '#3182CE', symbol: '→', title: 'Medium' },
    low: { color: '#38A169', symbol: '↓', title: 'Low' },
  };
  const config = configs[priority] || configs.medium;

  return (
    <span
      title={config.title}
      style={{ color: config.color, fontSize: size, fontWeight: 700, lineHeight: 1 }}
      className="shrink-0"
    >
      {config.symbol}
    </span>
  );
};
