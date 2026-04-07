import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  onFilterClick?: () => void;
  showFilter?: boolean;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  onFilterClick,
  showFilter = false,
  className = '',
}) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search size={14} className="absolute left-3 text-[#627D98] pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-8 pr-3 py-2 text-sm bg-[#F7FAFC] border border-[#DDE6ED] rounded-lg text-[#334E68] placeholder-[#A0AEC0] focus:outline-none focus:ring-1 focus:ring-[#0044BB] focus:border-[#0044BB] transition-all"
      />
      {showFilter && (
        <button
          onClick={onFilterClick}
          className="ml-2 p-2 text-[#627D98] hover:text-[#334E68] hover:bg-[#EDF2F7] rounded-lg transition-colors shrink-0"
        >
          <SlidersHorizontal size={14} />
        </button>
      )}
    </div>
  );
};
