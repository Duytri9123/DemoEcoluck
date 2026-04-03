import React from 'react';

interface CodeInputDisplayProps {
  code: string;
  length?: number;
}

export const CodeInputDisplay: React.FC<CodeInputDisplayProps> = ({ code, length = 6 }) => (
  <div className="flex items-center justify-center gap-2">
    {Array.from({ length }).map((_, i) => (
      <div
        key={i}
        className={`w-11 h-14 rounded-xl border-2 flex items-center justify-center transition-all ${
          i < code.length
            ? 'border-[#ba0014] bg-[#ffeced]'
            : i === code.length
            ? 'border-[#ba0014] bg-white animate-pulse'
            : 'border-[#ffd2d6] bg-[#fff4f4]'
        }`}
      >
        <span className="font-['Plus_Jakarta_Sans'] font-black text-xl text-[#ba0014]">
          {code[i] ?? ''}
        </span>
      </div>
    ))}
  </div>
);

export default CodeInputDisplay;
