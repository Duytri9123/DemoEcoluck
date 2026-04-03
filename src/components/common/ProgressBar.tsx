import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'primary' | 'secondary' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const COLOR_CLASSES: Record<string, string> = {
  primary: 'bg-gradient-to-r from-[#ba0014] to-[#ff5a51]',
  secondary: 'bg-gradient-to-r from-[#6c5a00] to-[#ffd709]',
  success: 'bg-gradient-to-r from-green-500 to-green-400',
  warning: 'bg-gradient-to-r from-orange-500 to-yellow-400',
};

const SIZE_CLASSES: Record<string, string> = {
  sm: 'h-2',
  md: 'h-4',
  lg: 'h-6',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercentage = false,
  color = 'secondary',
  size = 'md',
  animated = false,
}) => {
  const clampedValue = Math.min(Math.max(value, 0), max);
  const percentage = max > 0 ? (clampedValue / max) * 100 : 0;

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs font-medium text-zinc-600">{label}</span>}
          {showPercentage && (
            <span className="text-xs font-bold text-zinc-500">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-zinc-100 rounded-full overflow-hidden ${SIZE_CLASSES[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${COLOR_CLASSES[color]} ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={clampedValue}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
