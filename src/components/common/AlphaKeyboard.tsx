import React from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('').slice(0, 27);

interface AlphaKeyboardProps {
  value: string;
  maxLength?: number;
  onChange: (val: string) => void;
}

export const AlphaKeyboard: React.FC<AlphaKeyboardProps> = ({ value, maxLength = 6, onChange }) => {
  const handlePress = (char: string) => {
    if (value.length < maxLength) onChange(value + char);
  };
  const handleDelete = () => onChange(value.slice(0, -1));
  const handleClear = () => onChange('');

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="grid grid-cols-3 gap-2">
        {CHARS.map((char) => (
          <button
            key={char}
            onClick={() => handlePress(char)}
            disabled={value.length >= maxLength}
            className="py-3 rounded-xl bg-[#fff4f4] text-[#4d2128] font-['Plus_Jakarta_Sans'] font-bold text-sm active:scale-95 transition-all disabled:opacity-40"
          >
            {char}
          </button>
        ))}
        <button
          onClick={handleDelete}
          className="py-3 rounded-xl bg-[#ffeced] text-[#ba0014] font-bold text-sm active:scale-95 transition-all col-span-2"
        >
          ⌫ Xoá
        </button>
        <button
          onClick={handleClear}
          className="py-3 rounded-xl bg-[#ffeced] text-[#ba0014] font-bold text-sm active:scale-95 transition-all"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default AlphaKeyboard;
