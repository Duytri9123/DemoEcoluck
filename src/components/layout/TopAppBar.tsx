import React from 'react';
import { ArrowBackIcon } from '../icons';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  actions?: React.ReactNode;
  transparent?: boolean;
  showLogo?: boolean;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title,
  showBack = false,
  onBack,
  actions,
  transparent = false,
  showLogo = false,
}) => {
  return (
    <header
      className={`fixed-bar fixed top-0 w-full z-50 h-16 flex items-center justify-between px-4 ${
        transparent
          ? 'bg-transparent'
          : 'bg-white/80 backdrop-blur-md shadow-sm'
      }`}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-100 active:scale-95 transition-transform"
            aria-label="Quay lại"
          >
            <ArrowBackIcon size={24} color="#ba0014" />
          </button>
        )}
        {showLogo && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#ba0014] flex items-center justify-center">
              <span className="text-white text-xs font-black">E</span>
            </div>
            <span className="font-['Plus_Jakarta_Sans'] font-black text-xl text-[#ba0014] uppercase italic tracking-tight">
              EcoLuck
            </span>
          </div>
        )}
        {title && !showLogo && (
          <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#ba0014]">
            {title}
          </h1>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
};

export default TopAppBar;
