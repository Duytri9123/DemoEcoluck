import React from 'react';
import type { DrawRoom } from '../../types';
import { formatCurrency } from '../../utils/helpers';

interface MyRoomCardProps {
  room: DrawRoom;
  myTicketCount?: number;
  dimmed?: boolean;
  onViewRoom?: (roomId: string) => void;
}

export const MyRoomCard: React.FC<MyRoomCardProps> = ({
  room,
  myTicketCount = 0,
  dimmed = false,
  onViewRoom,
}) => {
  const progress = Math.min(100, (room.currentTickets / room.maxTickets) * 100);

  return (
    <div
      onClick={() => !dimmed && onViewRoom?.(room.id)}
      className={`rounded-2xl overflow-hidden shadow-sm transition-all ${
        dimmed ? 'opacity-60' : 'cursor-pointer active:scale-[0.99]'
      }`}
      style={{
        maskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 11px), radial-gradient(circle at 100% 50%, transparent 10px, black 11px)',
        WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 11px), radial-gradient(circle at 100% 50%, transparent 10px, black 11px)',
      }}
    >
      {/* Top band */}
      <div
        className="px-4 py-3 flex items-center gap-3"
        style={{
          background: dimmed
            ? '#ccc'
            : room.status === 'drawing' || room.status === 'full'
            ? 'linear-gradient(135deg, #ba0014, #7a000d)'
            : 'linear-gradient(135deg, #4d2128, #ba0014)',
        }}
      >
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-['Plus_Jakarta_Sans'] font-bold text-sm truncate">{room.name}</p>
          <p className="text-white/70 text-[10px]">{myTicketCount} vé tham gia</p>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white" className="opacity-60 flex-shrink-0">
          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
        </svg>
      </div>

      {/* Body */}
      <div className={`px-4 py-3 ${dimmed ? 'bg-[#f0f0f0]' : 'bg-white'}`}>
        <div className="flex items-center justify-between mb-2">
          <p className={`text-xs ${dimmed ? 'text-[#aaa]' : 'text-[#824c54]'}`}>{room.prizeDescription}</p>
          <p className={`font-['Plus_Jakarta_Sans'] font-black text-sm ${dimmed ? 'text-[#888]' : 'text-[#ba0014]'}`}>
            {formatCurrency(room.prizeValue)}
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className={`text-[10px] font-bold ${dimmed ? 'text-[#aaa]' : 'text-[#824c54]'}`}>
              {room.currentTickets}/{room.maxTickets} vé
            </span>
            <span className={`text-[10px] font-bold ${dimmed ? 'text-[#aaa]' : 'text-[#ba0014]'}`}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-1.5 bg-[#ffd2d6] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${dimmed ? 'bg-[#ccc]' : 'bg-[#ba0014]'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyRoomCard;
