import React, { useEffect, useState } from 'react';
import { ProgressBar } from '../../components/common/ProgressBar';
import { calculateWinRate } from '../../utils/helpers';
import {
  CURRENT_USER_ID,
  fetchActiveRoom,
  fetchUserTickets,
  MOCK_ACTIVITY,
  type ActivityItem,
} from './utils';
import type { DrawRoom, Ticket } from '../../types';

// ─── Prize Showcase ───────────────────────────────────────────────────────────
const PrizeShowcase: React.FC = () => (
  <section className="relative">
    <div className="bg-[#ffd2d6] rounded-2xl p-5 relative overflow-hidden flex items-center justify-between shadow-sm border border-[#de9ca4]/20">
      <div className="z-10 relative">
        <span className="inline-block px-3 py-1 bg-[#ba0014] text-white text-[10px] font-bold rounded-full mb-2 tracking-widest uppercase">
          Giải nhất
        </span>
        <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl text-[#ba0014] leading-tight">
          Xe Điện<br />
          <span className="text-[#6c5a00]">Thông Minh</span>
        </h2>
        <p className="text-[#824c54] font-medium mt-2 text-sm">Trị giá lên tới 18.000.000đ</p>
      </div>
      <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-40 h-40 pointer-events-none">
        <img
          src="https://lh3.googleusercontent.com/aida/ADBb0uhcghleyKUtY4hn0fQFfZ6gzAWUPIuvi-GnjN32CVYCEjQk70sw5xUz77Muo0yKidgyGE9-sJndnLqrnDB4MmGw7P9X3I1U3d_ZfzWP9DZGsd_3piAtm3hHE3UNmrXVAW1vkTSqzGYKlPraNOkP36gov3KyW-sHQhtt1Y_XcrLtPN4GXigZLxSyT1lvDjaH1jMgYWJYs3uzEtWGhbnfJ8kwrtxzQlszsLXw1MDQyjEKsWptqaHID3djRWJQKaA1j_T9KZpT7LVRLxE"
          alt="Xe điện"
          className="object-contain drop-shadow-2xl h-full w-full"
        />
      </div>
    </div>
  </section>
);

// ─── Lucky Wheel ──────────────────────────────────────────────────────────────
const LuckyWheel: React.FC = () => (
  <div className="relative w-72 h-72 mx-auto">
    <div className="absolute inset-0 rounded-full bg-[#ba0014]/20 blur-3xl animate-pulse pointer-events-none" />
    <div
      className="relative w-full h-full rounded-full border-8 border-[#ffd709] shadow-2xl overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #ffd709 0%, #ba0014 70%)',
        animation: 'spin 4s linear infinite',
      }}
    >
      <div className="w-full h-full grid grid-cols-2 grid-rows-2">
        {[
          { bg: 'bg-[#ba0014]', icon: '🍽️' },
          { bg: 'bg-[#a40010]', icon: '🎁' },
          { bg: 'bg-[#a40010]', icon: '⭐' },
          { bg: 'bg-[#ba0014]', icon: '🎟️' },
        ].map((seg, i) => (
          <div key={i} className={`${seg.bg} flex items-center justify-center border border-white/20`}>
            <span className="text-3xl">{seg.icon}</span>
          </div>
        ))}
      </div>
      {/* Center pin - counter-rotates to stay upright */}
      <div
        className="absolute inset-0 m-auto w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl z-20 border-4 border-[#ffd709]"
        style={{ animation: 'spin 4s linear infinite reverse' }}
      >
        <div className="w-4 h-4 bg-[#ba0014] rounded-full" />
      </div>
    </div>
    {/* Arrow indicator */}
    <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-30">
      <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[24px] border-t-white drop-shadow-md" />
    </div>
  </div>
);

// ─── Activity Feed ────────────────────────────────────────────────────────────
const ActivityFeed: React.FC<{ items: ActivityItem[] }> = ({ items }) => (
  <section className="space-y-3">
    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#4d2128] flex items-center gap-2">
      <span>👥</span> Người chơi vừa nhận vé
    </h3>
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-[#ffd2d6]/20">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#ff766b] flex-shrink-0">
            <img src={item.avatarUrl} alt={item.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm text-[#4d2128]">
              {item.name}{' '}
              <span className="font-normal text-[#824c54]">vừa nhận {item.ticketCount} vé</span>
            </p>
            <p className="text-[11px] text-[#a1676e] mt-0.5">{item.timeAgo}</p>
          </div>
          <span className="px-2.5 py-1 bg-[#ffe1e3] rounded-full text-[#ba0014] font-bold text-xs flex-shrink-0">
            {item.ticketCode}
          </span>
        </div>
      ))}
    </div>
  </section>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export const WheelPage: React.FC = () => {
  const [room, setRoom] = useState<DrawRoom | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchActiveRoom(), fetchUserTickets(CURRENT_USER_ID)]).then(([r, t]) => {
      if (!cancelled) { setRoom(r); setTickets(t); }
    });
    return () => { cancelled = true; };
  }, []);

  const availableCount = tickets.filter((t) => t.status === 'available').length;
  const currentTickets = room?.currentTickets ?? 880;
  const maxTickets = room?.maxTickets ?? 1000;
  const remaining = maxTickets - currentTickets;
  const winRate = calculateWinRate(availableCount, maxTickets);

  return (
    <div className="space-y-6">
      <PrizeShowcase />

      {/* Wheel */}
      <section className="flex flex-col items-center gap-6 py-2">
        <LuckyWheel />

        {/* Countdown meter */}
        <div className="w-full space-y-2">
          <div className="flex justify-between items-end">
            <p className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#ba0014] uppercase italic tracking-wide">
              Còn {remaining} vé nữa sẽ quay!
            </p>
            <span className="text-xs font-bold text-[#824c54] bg-[#ffe1e3] px-2 py-0.5 rounded-lg">
              {currentTickets}/{maxTickets}
            </span>
          </div>
          <ProgressBar value={currentTickets} max={maxTickets} color="secondary" size="md" />
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col gap-3 items-center">
        <button className="w-full bg-[#ba0014] text-white font-['Plus_Jakarta_Sans'] font-extrabold text-base py-4 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
          🔔 Nhận thông báo khi quay
        </button>
        <div className="flex gap-3 w-full">
          <div className="flex-1 bg-[#ffeced] p-4 rounded-2xl flex flex-col items-center gap-1 border border-[#ffd2d6]/30">
            <span className="text-[10px] font-bold text-[#824c54] uppercase tracking-wide">Vé của bạn</span>
            <span className="text-2xl font-['Plus_Jakarta_Sans'] font-black text-[#ba0014]">
              {String(availableCount).padStart(2, '0')}
            </span>
          </div>
          <div className="flex-1 bg-[#ffd709] p-4 rounded-2xl flex flex-col items-center gap-1 border border-[#ffd709]/30">
            <span className="text-[10px] font-bold text-[#6c5a00] uppercase tracking-wide">Tỉ lệ thắng</span>
            <span className="text-2xl font-['Plus_Jakarta_Sans'] font-black text-[#6c5a00]">{winRate}</span>
          </div>
        </div>
      </section>

      <ActivityFeed items={MOCK_ACTIVITY} />
    </div>
  );
};

export default WheelPage;
