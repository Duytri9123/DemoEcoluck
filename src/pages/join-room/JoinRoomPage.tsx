import React, { useState, useEffect } from 'react';
import { lookupRoom } from './utils';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { CodeInputDisplay } from '../../components/common/CodeInputDisplay';
import { AlphaKeyboard } from '../../components/common/AlphaKeyboard';
import { RoomSearchStatus } from '../../components/common/RoomSearchStatus';
import type { DrawRoom } from '../../types';

interface JoinRoomPageProps {
  onBack: () => void;
  onCreateRoom: () => void;
  onJoinSuccess?: (roomId: string) => void;
}

export const JoinRoomPage: React.FC<JoinRoomPageProps> = ({ onBack, onCreateRoom, onJoinSuccess }) => {
  const [code, setCode] = useState('');
  const [foundRoom, setFoundRoom] = useState<DrawRoom | null>(null);
  const [searching, setSearching] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    if (code.length === 6) {
      setSearching(true);
      lookupRoom(code).then((room) => {
        setFoundRoom(room);
        setSearching(false);
      });
    } else {
      setFoundRoom(null);
      setJoined(false);
    }
  }, [code]);

  const isFull = foundRoom ? foundRoom.currentTickets >= foundRoom.maxTickets : false;
  const isDrawing = foundRoom?.status === 'drawing' || foundRoom?.status === 'completed';
  const canJoin = !!foundRoom && !isFull && !isDrawing && !joined;

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={onBack} title="Tham gia phòng" />

      <main className="pt-16 pb-10 px-4 space-y-5">
        {/* Header */}
        <div className="text-center pt-4 space-y-2">
          <div className="text-5xl">🔑</div>
          <h1 className="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-[#4d2128]">Nhập mã phòng</h1>
          <p className="text-[#824c54] text-sm">Nhập mã 6 ký tự để tham gia phòng quay số</p>
        </div>

        {/* Code display */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
          <CodeInputDisplay code={code} length={6} />
          <RoomSearchStatus code={code} searching={searching} room={foundRoom} />
        </div>

        {/* Keyboard */}
        <AlphaKeyboard value={code} maxLength={6} onChange={setCode} />

        {/* Join button */}
        <button
          disabled={!canJoin}
          onClick={() => {
            setJoined(true);
            if (foundRoom) onJoinSuccess?.(foundRoom.id);
          }}
          className="w-full py-4 rounded-2xl bg-[#ba0014] text-white font-['Plus_Jakarta_Sans'] font-black text-base active:scale-95 transition-all disabled:opacity-40"
        >
          {joined ? '✓ Đã tham gia!' : 'Tham gia →'}
        </button>

        {/* Create room link */}
        <p className="text-center text-sm text-[#824c54]">
          Bạn chưa có mã?{' '}
          <button onClick={onCreateRoom} className="text-[#ba0014] font-bold underline">
            Tạo phòng mới
          </button>
        </p>

        {/* Recent winner */}
        <div
          className="bg-white rounded-2xl p-4 shadow-sm"
          style={{
            maskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 11px), radial-gradient(circle at 100% 50%, transparent 10px, black 11px)',
            WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 11px), radial-gradient(circle at 100% 50%, transparent 10px, black 11px)',
          }}
        >
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#824c54] mb-3">Người thắng gần đây</p>
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?img=1" alt="winner" className="w-10 h-10 rounded-full border-2 border-[#ffd709]" />
            <div className="flex-1">
              <p className="font-bold text-[#4d2128] text-sm">Nguyễn Văn Lucky</p>
              <p className="text-[#824c54] text-xs">Phòng 12h • Xe điện 18.000.000đ</p>
            </div>
            <span className="text-[#ffd709] text-xl">🏆</span>
          </div>
        </div>
      </main>
    </div>
  );
};
