import React, { useState } from 'react';
import { confirmJoinRoom } from './utils';
import type { DrawRoom } from '../../types';
import { formatCurrency } from '../../utils/helpers';

interface JoinRoomConfirmPageProps {
  room: DrawRoom;
  ticketCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export const JoinRoomConfirmPage: React.FC<JoinRoomConfirmPageProps> = ({
  room,
  ticketCount,
  onConfirm,
  onCancel,
}) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const ticketIds = Array.from({ length: ticketCount }, (_, i) => `ticket-00${i + 1}`);
      await confirmJoinRoom(room.id, ticketIds);
      onConfirm();
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="fixed-overlay fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#fff4f4] rounded-t-3xl p-6 pb-10 space-y-5 animate-slide-up">
        {/* Ticket icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-[#ffd709] flex items-center justify-center shadow-lg">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#6c5a00">
              <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-1">
          <h2 className="font-['Plus_Jakarta_Sans'] text-xl font-extrabold text-[#4d2128]">
            Xác nhận tham gia
          </h2>
          <p className="text-[#824c54] text-sm leading-relaxed">
            Bạn sẽ dùng{' '}
            <span className="font-black text-[#ba0014]">{ticketCount} vé</span>{' '}
            vào phòng{' '}
            <span className="font-black text-[#4d2128]">{room.name}</span>
          </p>
        </div>

        {/* Prize info */}
        <div className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#824c54]">Giải thưởng</p>
            <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-sm mt-0.5">{room.prizeDescription}</p>
          </div>
          <span className="font-['Plus_Jakarta_Sans'] font-black text-[#ba0014] text-lg">
            {formatCurrency(room.prizeValue)}
          </span>
        </div>

        {/* Warning */}
        <div className="bg-[#ffeced] rounded-2xl p-4 space-y-2">
          <p className="text-[#ba0014] font-bold text-xs uppercase tracking-wider flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
            Lưu ý quan trọng
          </p>
          <ul className="space-y-1.5">
            <li className="flex items-start gap-2 text-xs text-[#4d2128]">
              <span className="text-[#ba0014] font-bold mt-0.5">•</span>
              Vé đã dùng sẽ không được hoàn lại sau khi xác nhận tham gia phòng.
            </li>
            <li className="flex items-start gap-2 text-xs text-[#4d2128]">
              <span className="text-[#ba0014] font-bold mt-0.5">•</span>
              Kết quả quay số là ngẫu nhiên và hoàn toàn công bằng với tất cả người tham gia.
            </li>
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-4 rounded-2xl bg-[#ffd709] text-[#6c5a00] font-['Plus_Jakarta_Sans'] font-black text-base active:scale-95 transition-all"
          >
            HUỶ
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="flex-[2] py-4 rounded-2xl bg-[#ba0014] text-white font-['Plus_Jakarta_Sans'] font-black text-base active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
            ) : (
              'XÁC NHẬN →'
            )}
          </button>
        </div>

        {/* Decorative bottom */}
        <div className="flex justify-center gap-3 pt-2 opacity-40">
          <div className="w-8 h-8 rounded-full bg-[#ffd709]" />
          <div className="w-6 h-6 rounded-full bg-[#ba0014] self-end" />
          <div className="w-10 h-10 rounded-full bg-[#ffd709]/60" />
          <div className="w-5 h-5 rounded-full bg-[#ba0014]/40 self-end" />
          <div className="w-7 h-7 rounded-full bg-[#ffd709]" />
        </div>
      </div>
    </div>
  );
};
