import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'py-2 px-4 text-sm',
  md: 'py-3 px-6 text-base',
  lg: 'py-4 px-8 text-lg',
};

export const PrimaryButton: React.FC<ButtonProps> = ({
  children, onClick, disabled, loading, fullWidth, size = 'md', type = 'button', className = '',
}) => (
  <button
    type={type}
    onClick={!disabled && !loading ? onClick : undefined}
    disabled={disabled || loading}
    className={`font-['Plus_Jakarta_Sans'] font-bold rounded-xl bg-[#ba0014] text-white
      active:scale-95 transition-all duration-200 flex items-center justify-center gap-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${fullWidth ? 'w-full' : ''} ${SIZE_CLASSES[size]} ${className}`}
  >
    {loading && (
      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    )}
    {children}
  </button>
);

export const SecondaryButton: React.FC<ButtonProps> = ({
  children, onClick, disabled, loading, fullWidth, size = 'md', type = 'button', className = '',
}) => (
  <button
    type={type}
    onClick={!disabled && !loading ? onClick : undefined}
    disabled={disabled || loading}
    className={`font-['Plus_Jakarta_Sans'] font-bold rounded-xl bg-[#ffd709] text-[#6c5a00]
      active:scale-95 transition-all duration-200 flex items-center justify-center gap-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${fullWidth ? 'w-full' : ''} ${SIZE_CLASSES[size]} ${className}`}
  >
    {loading && (
      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    )}
    {children}
  </button>
);

export const OutlineButton: React.FC<ButtonProps> = ({
  children, onClick, disabled, loading, fullWidth, size = 'md', type = 'button', className = '',
}) => (
  <button
    type={type}
    onClick={!disabled && !loading ? onClick : undefined}
    disabled={disabled || loading}
    className={`font-['Plus_Jakarta_Sans'] font-bold rounded-xl border-2 border-[#ba0014] text-[#ba0014] bg-transparent
      active:scale-95 transition-all duration-200 flex items-center justify-center gap-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${fullWidth ? 'w-full' : ''} ${SIZE_CLASSES[size]} ${className}`}
  >
    {loading && (
      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    )}
    {children}
  </button>
);
