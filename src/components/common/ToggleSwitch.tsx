import React from 'react';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  size = 'md',
}) => {
  const dimensions =
    size === 'sm'
      ? { width: 'w-9', height: 'h-5', dot: 'w-3.5 h-3.5', translate: 'translate-x-4' }
      : size === 'lg'
      ? { width: 'w-14', height: 'h-8', dot: 'w-6 h-6', translate: 'translate-x-6' }
      : { width: 'w-12', height: 'h-6', dot: 'w-5 h-5', translate: 'translate-x-6' };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onChange(!checked);
      }}
      className={`relative inline-flex flex-shrink-0 ${dimensions.width} ${dimensions.height} rounded-full transition-all duration-300 ease-in-out p-0.5 cursor-pointer focus:outline-none ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${
        checked
          ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-[0_0_15px_rgba(139,92,246,0.5)] border border-purple-400/40'
          : 'bg-slate-800/80 border border-white/10 hover:bg-slate-700/80'
      }`}
    >
      <span
        className={`pointer-events-none inline-block ${dimensions.dot} transform rounded-full bg-white shadow-md ring-0 transition duration-300 ease-in-out ${
          checked ? `${dimensions.translate} bg-white shadow-purple-500/50` : 'translate-x-0 bg-slate-300'
        }`}
      />
    </button>
  );
};
