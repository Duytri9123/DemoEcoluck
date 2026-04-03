import React from 'react';
import { TicketIcon } from '../icons';

interface TicketCountDisplayProps {
  count: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const SIZE_CONFIG = {
  sm: { text: 'text-lg', label: 'text-[10px]', icon: 16 },
  md: { text: 'text-2xl', label: 'text-xs', icon: 20 },
  lg: { text: 'text-4xl', label: 'text-sm', icon: 28 },
};

export const TicketCountDisplay: React.FC<TicketCountDisplayProps> = ({
  count,
  label = 'Vé của bạn',
  size = 'md',
  animated = false,
}) => {
  const cfg = SIZE_CONFIG[size];

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1">
        <TicketIcon size={cfg.icon} color="#ba0014" />
        <span
          className={`font-['Plus_Jakarta_Sans'] font-black ${cfg.text} text-[#ba0014] ${
            animated ? 'transition-all duration-300' : ''
          }`}
        >
          {count}
        </span>
      </div>
      <span className={`${cfg.label} font-bold text-zinc-500 uppercase tracking-wide`}>
        {label}
      </span>
    </div>
  );
};

export default TicketCountDisplay;
