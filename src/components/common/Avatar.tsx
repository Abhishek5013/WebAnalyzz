import React from 'react';

interface AvatarProps {
  initials: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  color?: string;
  src?: string;
  className?: string;
}

const COLOR_MAP: Record<string, string> = {
  AH: 'bg-purple-400',
  DA: 'bg-blue-500',
  CS: 'bg-green-500',
  BB: 'bg-orange-400',
  BS: 'bg-rose-400',
  SM: 'bg-teal-500',
};

const SIZE_MAP = {
  xs: 'w-5 h-5 text-[9px]',
  sm: 'w-7 h-7 text-xs',
  md: 'w-8 h-8 text-sm',
  lg: 'w-10 h-10 text-base',
};

export const Avatar: React.FC<AvatarProps> = ({
  initials,
  size = 'sm',
  color,
  className = '',
}) => {
  const bg = color || COLOR_MAP[initials] || 'bg-gray-400';
  return (
    <div
      className={`${SIZE_MAP[size]} ${bg} rounded-full flex items-center justify-center text-white font-semibold shrink-0 ${className}`}
    >
      {initials?.slice(0, 2)}
    </div>
  );
};
