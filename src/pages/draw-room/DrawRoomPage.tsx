import React, { useEffect, useState } from 'react';
import { ProgressBar } from '../../components/common/ProgressBar';
import { CURRENT_USER_ID, fetchRooms, fetchAvailableTickets, joinRoom } from './utils';
import type { DrawRoom, Ticket } from '../../types';
import { formatCurrency } from '../../utils/helpers';

// ─── Spin Wheel ───────────────────────────────────────────────────────────────
const SpinWheel: React.FC<{ room: DrawRoom }> = ({ room }) => (
  <div className="bg-white rounded-b-2xl p-5 shadow-sm relative overflow-hidden mb-6">
    <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff766b]/10 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />

    {/* Room info */}
    <div className="flex items-center justify-between mb-5 relative z-10">
      <div>
        <h3 className="text-xl font-['Plus_Jakarta_Sans'] font-extrabold text-[#ba0014]">
          Phòng: {room.id.slice(-6).toUpperCase()}
        </h3>
        <p className="text-[10px] font-bold text-[#824c54] uppercase tracking-tight">Đang kết nối...</p>
      </div>
      <div className="bg-[#ffe1e3] px-3 py-2 rounded-xl text-right">
        <span className="block text-sm font-black text-[#ba0014] leading-none">
          {room.currentTickets}/{room.maxTickets}
        </span>
        <span className="text-[9px] font-bold text-[#824c54] uppercase tracking-widest">Vé tham gia</span>
      </div>
    </div>

    {/* Wheel */}
    <div className="flex justify-center mb-6 relative">
      <div className="relative w-60 h-60 rounded-full border-[10px] border-[#ffd2d6] flex items-center justify-center overflow-hidden"
        style={{ boxShadow: '0 0 50px -10px rgba(186,0,20,0.4)' }}>
        <div className="absolute inset-0 rounded-full border-8 border-[#ffd709]/50" />
        <div className="w-full h-full rounded-full opacity-90"
          style={{ background: 'conic-gradient(from 0deg, #ba0014 0deg 30deg, #ffffff 30deg 60deg, #6c5a00 60deg 90deg, #ffffff 90deg 120deg, #ba0014 120deg 150deg, #ffffff 150deg 180deg, #6c5a00 180deg 210deg, #ffffff 210deg 240deg, #ba0014 240deg 270deg, #ffffff 270deg 300deg, #6c5a00 300deg 330deg, #ffffff 330deg 360deg)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center z-20 border-4 border-[#ba0014]">
            <div className="w-4 h-4 bg-[#ba0014] rounded-full" />
          </div>
        </div>
        {/* Arrow */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-7 bg-[#ba0014] rounded-b-full z-30 shadow-lg" />
      </div>

      {/* Winner toast */}
      <div className="absolute -top-2 -right-1 bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-lg border border-[#ffd2d6] rotate-6 max-w-[120px]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full overflow-hidden bg-[#ffe1e3] flex-shrink-0">
            <img src="https://i.pravatar.cc/150?img=2" alt="winner" className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] font-bold text-[#ba0014] truncate">Minh Anh vừa thắng!</span>
        </div>
      </div>
    </div>

    {/* Spin button */}
    <button className="w-full py-4 text-[#4d2128] font-['Plus_Jakarta_Sans'] font-black text-xl rounded-2xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 mb-5"
      style={{ background: 'linear-gradient(to right, #6c5a00, #ffd709)' }}>
      🎲 QUAY NGAY
    </button>

    {/* Participants */}
    <div>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-bold text-[#824c54] flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse inline-block" />
          {room.participants.length} người đang tham gia
        </h4>
        <button className="text-xs font-bold text-[#ba0014]">Xem tất cả</button>
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        {room.participants.slice(0, 4).map((p, i) => (
          <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm bg-[#ffe1e3]">
            <img src={p.avatarUrl} alt={p.displayName} className="w-full h-full object-cover" />
          </div>
        ))}
        {room.participants.length > 4 && (
          <div className="w-8 h-8 rounded-full border-2 border-white bg-[#ffd2d6] flex items-center justify-center shadow-sm">
            <span className="text-[9px] font-black text-[#824c54]">+{room.participants.length - 4}</span>
          </div>
        )}
      </div>
    </div>
  </div>
);

// ─── Room Card ────────────────────────────────────────────────────────────────
const RoomCard: React.FC<{ room: DrawRoom; onJoin: (id: string) => void }> = ({ room, onJoin }) => {
  const isActive = room.status === 'filling' || room.status === 'waiting';

  return (
    <div
      className={`min-w-[260px] rounded-2xl p-4 flex flex-col justify-between shadow-sm cursor-pointer active:scale-[0.98] transition-transform ${isActive ? 'bg-white border-l-4 border-[#ba0014]' : 'bg-[#ffeced] border-l-4 border-[#de9ca4]/40'}`}
      style={{ maskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 11px), radial-gradient(circle at 100% 50%, transparent 10px, black 11px)', WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 11px), radial-gradient(circle at 100% 50%, transparent 10px, black 11px)' }}
      onClick={() => isActive && onJoin(room.id)}
    >
      <div className="mb-3">
        <div className="flex justify-between items-start">
          <p className={`font-['Plus_Jakarta_Sans'] font-bold text-sm leading-tight ${isActive ? 'text-[#ba0014]' : 'text-[#6c5a00]'}`}>
            {room.name}
          </p>
          <span className="text-base font-black text-[#ba0014] leading-none">
            {room.currentTickets}<span className="text-[9px] font-bold opacity-60">/{room.maxTickets}</span>
          </span>
        </div>
        <p className="text-[#824c54] text-[10px] font-medium mt-1">
          🏆 {formatCurrency(room.prizeValue)}
        </p>
      </div>
      <ProgressBar value={room.currentTickets} max={room.maxTickets} color={isActive ? 'primary' : 'warning'} size="sm" />
      {isActive && (
        <button onClick={(e) => { e.stopPropagation(); onJoin(room.id); }}
          className="mt-3 w-full bg-[#ba0014] text-white py-2 rounded-xl font-bold text-sm active:scale-95 transition-transform">
          Tham Gia
        </button>
      )}
      {!isActive && (
        <div className="mt-3 text-center text-[10px] font-bold text-[#824c54] uppercase tracking-wide">
          {room.status === 'completed' ? 'Đã kết thúc' : 'Sắp ra mắt'}
        </div>
      )}
    </div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
interface DrawRoomPageProps {
  onJoinRoom?: (roomId: string, ticketCount: number) => void;
  onGoToJoinRoom?: () => void;
}

export const DrawRoomPage: React.FC<DrawRoomPageProps> = ({ onJoinRoom, onGoToJoinRoom }) => {
  const [rooms, setRooms] = useState<DrawRoom[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [activeRoom, setActiveRoom] = useState<DrawRoom | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchRooms(), fetchAvailableTickets(CURRENT_USER_ID)]).then(([r, t]) => {
      if (!cancelled) {
        setRooms(r);
        setTickets(t);
        setActiveRoom(r.find((rm) => rm.status === 'filling') ?? r[0] ?? null);
      }
    });
    return () => { cancelled = true; };
  }, []);

  const handleJoin = async (roomId: string) => {
    if (tickets.length === 0) return;
    const ticketId = tickets[0].id;
    const updated = await joinRoom(roomId, [ticketId]);
    setRooms((prev) => prev.map((r) => (r.id === roomId ? updated : r)));
    setActiveRoom(updated);
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    onJoinRoom?.(roomId, 1);
  };

  if (!activeRoom) {
    return <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-2xl h-24 animate-pulse" />)}</div>;
  }

  return (
    <div className="space-y-0 -mx-4">
      <SpinWheel room={activeRoom} />

      <div className="px-4 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-['Plus_Jakarta_Sans'] font-extrabold tracking-tight text-[#ba0014]">
            Phòng May Mắn
          </h2>
          <span className="text-[10px] font-bold text-[#6c5a00] uppercase tracking-widest bg-[#ffd709]/30 px-3 py-1 rounded-full">
            Trực tiếp
          </span>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} onJoin={handleJoin} />
          ))}
          {/* Friend room */}
          <div className="min-w-[220px] bg-[#ffeced] rounded-2xl p-4 border-2 border-dashed border-[#de9ca4]/50 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">👥</span>
              <div>
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#4d2128]">Phòng bạn bè</h3>
                <p className="text-[10px] text-[#824c54]">Nhập mã tham gia</p>
              </div>
            </div>
            <button
              onClick={onGoToJoinRoom}
              className="w-full bg-[#6c5a00] text-[#ffd709] px-3 py-2 rounded-xl text-xs font-bold active:scale-95 transition-transform"
            >
              Tham gia phòng bạn bè →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawRoomPage;
