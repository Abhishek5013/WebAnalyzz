import React from 'react';

interface KPICardProps {
  value: number | string;
  label: string;
  bgColor: string;
  textColor: string;
  valueColor?: string;
  sublabel?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  value,
  label,
  bgColor,
  textColor,
  valueColor,
  sublabel,
}) => {
  return (
    <div
      className={`rounded-xl p-5 flex flex-col justify-between min-w-[120px] flex-1 shadow-sm border border-white/40 transition-transform hover:-translate-y-0.5 hover:shadow-md`}
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="text-4xl font-bold leading-none mb-2"
        style={{ color: valueColor || textColor }}
      >
        {value}
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: textColor }}>
          {label}
        </div>
        {sublabel && (
          <div className="text-[11px] mt-0.5" style={{ color: textColor, opacity: 0.7 }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};
