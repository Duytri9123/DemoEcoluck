import React from 'react';
import { formatCurrency } from '../../utils/helpers';

interface FloatingCartButtonProps {
  itemCount: number;
  totalAmount: number;
  onClick: () => void;
}

export const FloatingCartButton: React.FC<FloatingCartButtonProps> = ({
  itemCount,
  totalAmount,
  onClick,
}) => {
  if (itemCount === 0) return null;

  return (
    <div className="fixed-overlay fixed bottom-24 left-4 right-4 z-40">
      <button
        onClick={onClick}
        className="w-full bg-[#ba0014] text-white p-4 rounded-xl shadow-2xl flex items-center justify-between active:scale-95 transition-all duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17 7 17h11v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H15c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0019.5 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#ffd709] text-[#6c5a00] text-[10px] font-black rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          </div>
          <div>
            <p className="text-[10px] opacity-70 uppercase font-bold tracking-widest">Giỏ hàng</p>
            <p className="font-['Plus_Jakarta_Sans'] font-black text-lg leading-none">
              {formatCurrency(totalAmount)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-white/20 px-3 py-1.5 rounded-lg">
          <span className="font-bold text-sm uppercase">Xem giỏ</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </div>
      </button>
    </div>
  );
};

export default FloatingCartButton;
