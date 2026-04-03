import React from 'react';

interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  badge?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'filled' | 'ghost';
  label?: string;
}

const SIZE_CLASSES = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

export const IconButton: React.FC<IconButtonProps> = ({
  icon, onClick, disabled, badge, size = 'md', variant = 'ghost', label,
}) => (
  <button
    onClick={!disabled ? onClick : undefined}
    disabled={disabled}
    aria-label={label}
    className={`relative flex items-center justify-center rounded-full active:scale-90 transition-transform duration-200
      disabled:opacity-50 disabled:cursor-not-allowed
      ${variant === 'filled' ? 'bg-[#ba0014] text-white' : 'hover:bg-zinc-100 text-zinc-600'}
      ${SIZE_CLASSES[size]}`}
  >
    {icon}
    {badge !== undefined && badge > 0 && (
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ba0014] text-white text-[9px] font-black rounded-full flex items-center justify-center">
        {badge > 9 ? '9+' : badge}
      </span>
    )}
  </button>
);

export default IconButton;
