import React, { useEffect, useState } from 'react';
import { fetchMyRooms } from './utils';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { MyRoomCard } from '../../components/cards/MyRoomCard';
import type { DrawRoom } from '../../types';

const CURRENT_USER_ID = 'user-001';

interface MyRoomsPageProps {
  onBack: () => void;
  onEarnTickets?: () => void;
  onViewRoom?: (roomId: string) => void;
}

// ─── Section Header ───────────────────────────────────────────────────────────
const SectionHeader: React.FC<{ label: string; badge?: string; badgeColor?: string }> = ({
  label, badge, badgeColor = 'bg-[#ffd709] text-[#6c5a00]',
}) => (
  <div className="flex items-center gap-2">
    <p className="text-[10px] font-black uppercase tracking-widest text-[#824c54]">{label}</p>
    {badge && (
      <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${badgeColor}`}>
        {badge}
      </span>
    )}
  </div>
);

// ─── Empty State ──────────────────────────────────────────────────────────────
const EmptyRooms: React.FC = () => (
  <div className="text-center py-12 space-y-3">
    <div className="text-5xl">🎪</div>
    <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128]">Chưa có phòng nào</p>
    <p className="text-[#824c54] text-sm">Tham gia phòng quay số để bắt đầu!</p>
  </div>
);

// ─── Bottom CTA ───────────────────────────────────────────────────────────────
const EarnTicketsCTA: React.FC<{ onPress?: () => void }> = ({ onPress }) => (
  <div className="fixed-overlay fixed bottom-0 left-0 right-0 p-4 bg-[#fff4f4]/90 backdrop-blur-md border-t border-[#ffd2d6]/30">
    <div className="bg-[#4d2128] rounded-2xl p-4 flex items-center justify-between">
      <div>
        <p className="text-[#ffd709] text-[10px] font-black uppercase tracking-wider">Mẹo hay</p>
        <p className="text-white font-['Plus_Jakarta_Sans'] font-bold text-sm mt-0.5">NHIỀU VÉ HƠN, MAY MẮN HƠN!</p>
      </div>
      <button
        onClick={onPress}
        className="bg-[#ffd709] text-[#6c5a00] font-['Plus_Jakarta_Sans'] font-black text-xs px-4 py-2.5 rounded-xl active:scale-95 transition-all whitespace-nowrap"
      >
        KIẾM VÉ NGAY
      </button>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export const MyRoomsPage: React.FC<MyRoomsPageProps> = ({ onBack, onEarnTickets, onViewRoom }) => {
  const [rooms, setRooms] = useState<DrawRoom[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyRooms(CURRENT_USER_ID).then((r) => {
      setRooms(r);
      setLoading(false);
    });
  }, []);

  const getMyTickets = (room: DrawRoom) =>
    room.participants.find((p) => p.userId === CURRENT_USER_ID)?.ticketCount ?? 0;

  const activeRooms = rooms.filter((r) => r.status === 'filling' || r.status === 'waiting');
  const drawingRooms = rooms.filter((r) => r.status === 'drawing' || r.status === 'full');
  const pastRooms = rooms.filter((r) => r.status === 'completed' || r.status === 'cancelled');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
        <TopAppBar showBack onBack={onBack} title="Phòng của tôi" />
        <main className="pt-16 pb-10 px-4 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl h-24 animate-pulse" />
          ))}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={onBack} title="Phòng của tôi" />

      <main className="pt-16 pb-32 px-4 space-y-6">
        <div className="pt-2">
          <h1 className="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-[#4d2128]">Phòng của tôi</h1>
          <p className="text-[#824c54] text-sm mt-1">Theo dõi các phòng bạn đang tham gia</p>
        </div>

        {activeRooms.length > 0 && (
          <section className="space-y-3">
            <SectionHeader label="Vòng quay trưa nay" badge="Sắp quay" />
            {activeRooms.map((room) => (
              <MyRoomCard key={room.id} room={room} myTicketCount={getMyTickets(room)} onViewRoom={onViewRoom} />
            ))}
          </section>
        )}

        {drawingRooms.length > 0 && (
          <section className="space-y-3">
            <SectionHeader label="Đại tiệc bạn bè" badge="Đang quay" badgeColor="bg-[#ba0014] text-white animate-pulse" />
            {drawingRooms.map((room) => (
              <MyRoomCard key={room.id} room={room} myTicketCount={getMyTickets(room)} onViewRoom={onViewRoom} />
            ))}
          </section>
        )}

        {pastRooms.length > 0 && (
          <section className="space-y-3">
            <SectionHeader label="Sự kiện đã kết thúc" />
            {pastRooms.map((room) => (
              <MyRoomCard key={room.id} room={room} myTicketCount={getMyTickets(room)} dimmed />
            ))}
          </section>
        )}

        {rooms.length === 0 && <EmptyRooms />}
      </main>

      <EarnTicketsCTA onPress={onEarnTickets} />
    </div>
  );
};
