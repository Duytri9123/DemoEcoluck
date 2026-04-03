import React from 'react';
import type { DrawRoom } from '../../types';
import { formatCurrency } from '../../utils/helpers';

interface RoomSearchStatusProps {
  code: string;
  searching: boolean;
  room: DrawRoom | null;
}

export const RoomSearchStatus: React.FC<RoomSearchStatusProps> = ({ code, searching, room }) => {
  if (code.length < 6) return null;

  const isFull = room ? room.currentTickets >= room.maxTickets : false;
  const isDrawing = room?.status === 'drawing' || room?.status === 'completed';

  return (
    <div className="space-y-3">
      {searching ? (
        <div className="flex justify-center">
          <span className="text-xs text-[#824c54] animate-pulse">Đang tìm kiếm...</span>
        </div>
      ) : room ? (
        <>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full">
              ✓ Phòng tồn tại
            </span>
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${isFull ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
              {isFull ? '✗ Phòng đã đầy' : `✓ Còn chỗ (${room.currentTickets}/${room.maxTickets})`}
            </span>
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${isDrawing ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
              {isDrawing ? '✗ Phòng đã quay' : '⏳ Chưa quay'}
            </span>
          </div>
          {/* Prize preview */}
          <div className="bg-[#ffeced] rounded-xl p-3 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-[#824c54] uppercase tracking-wider">Giải thưởng</p>
              <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-sm mt-0.5">{room.prizeDescription}</p>
            </div>
            <p className="font-['Plus_Jakarta_Sans'] font-black text-[#ba0014]">{formatCurrency(room.prizeValue)}</p>
          </div>
        </>
      ) : (
        <div className="flex justify-center">
          <span className="bg-red-100 text-red-700 text-[10px] font-bold px-3 py-1 rounded-full">
            ✗ Không tìm thấy phòng
          </span>
        </div>
      )}
    </div>
  );
};

export default RoomSearchStatus;
