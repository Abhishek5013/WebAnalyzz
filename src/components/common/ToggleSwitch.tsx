import React from 'react';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: 'sm' | 'md';
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  size = 'md',
}) => {
  const trackSize = size === 'sm' ? 'w-8 h-4' : 'w-10 h-5';
  const thumbSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';
  const thumbTranslate = size === 'sm' ? 'translate-x-4' : 'translate-x-5';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex items-center rounded-full transition-colors duration-200 focus:outline-none ${trackSize} ${
        checked ? 'bg-[#38A169]' : 'bg-[#CBD5E0]'
      }`}
    >
      <span
        className={`${thumbSize} bg-white rounded-full shadow-sm transition-transform duration-200 transform ${
          checked ? thumbTranslate : 'translate-x-0.5'
        }`}
      />
    </button>
  );
};
