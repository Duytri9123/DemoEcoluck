import React, { useEffect, useState } from 'react';
import type { LeaderboardEntry, Ticket } from '../../types';
import { QRCodeIcon, CasinoIcon, TicketIcon } from '../../components/icons';
import { CURRENT_USER_ID, fetchTickets, fetchLeaderboard } from './utils';

// ─── Hero: Ticket Balance ─────────────────────────────────────────────────────
const TicketHero: React.FC<{ count: number }> = ({ count }) => (
  <section className="relative overflow-hidden rounded-2xl bg-[#ffd709] p-7 shadow-lg">
    <div className="absolute -right-6 -top-6 opacity-10 pointer-events-none">
      <TicketIcon size={140} color="#6c5a00" />
    </div>
    <div className="relative z-10 space-y-1">
      <p className="text-[#6c5a00] font-['Be_Vietnam_Pro'] font-semibold uppercase tracking-wider text-[10px]">
        Tổng quan EcoLuck
      </p>
      <h2 className="font-['Plus_Jakarta_Sans'] font-black text-4xl text-[#4d2128] leading-tight">
        Bạn có: {count} vé
      </h2>
      <div className="flex items-center gap-2 mt-3 bg-white/40 backdrop-blur-sm w-fit px-3 py-1 rounded-full border border-white/30">
        <span className="text-[#ba0014] text-sm">✨</span>
        <span className="text-[10px] font-bold text-[#4d2128] italic uppercase">
          Sẵn sàng để thắng giải
        </span>
      </div>
    </div>
  </section>
);

// ─── Leaderboard ──────────────────────────────────────────────────────────────
const Leaderboard: React.FC<{ entries: LeaderboardEntry[] }> = ({ entries }) => {
  const top1 = entries[0];
  const rest = entries.slice(1, 3);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#4d2128]">
          🔥 Top 10 người nhiều vé nhất
        </h3>
        <span className="text-[10px] font-bold text-[#ba0014] italic uppercase tracking-tight">
          Bảng vàng tuần
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {/* Top 1 */}
        {top1 && (
          <div className="bg-white rounded-2xl p-4 border-b-4 border-[#ffd709] shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-[#ffd709] overflow-hidden">
                  <img
                    src={top1.avatarUrl}
                    alt={top1.displayName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-2 -left-2 bg-[#ffd709] text-[#6c5a00] text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-sm">
                  1ST
                </div>
              </div>
              <div>
                <p className="font-['Be_Vietnam_Pro'] font-bold text-sm text-[#4d2128]">
                  {top1.displayName}
                </p>
                <p className="text-[11px] text-[#824c54]">Thành phố Hồ Chí Minh</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-['Plus_Jakarta_Sans'] font-black text-[#ba0014] text-xl tracking-tight">
                {top1.totalTicketsUsed}
              </p>
              <p className="text-[10px] uppercase font-bold text-[#a1676e]">Vé</p>
            </div>
          </div>
        )}

        {/* Rank 2–3 */}
        <div className="bg-[#ffe1e3] rounded-2xl p-4 flex flex-col gap-3">
          {rest.map((entry) => (
            <div
              key={entry.userId}
              className="flex items-center justify-between border-b border-[#de9ca4]/40 pb-2 last:border-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <span className="font-['Plus_Jakarta_Sans'] font-black text-[#824c54] w-4 italic text-sm">
                  {entry.rank}
                </span>
                <span className="text-sm font-semibold text-[#4d2128]">{entry.displayName}</span>
              </div>
              <span className="text-sm font-bold text-[#4d2128]">{entry.totalTicketsUsed} vé</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Single Ticket Card ───────────────────────────────────────────────────────
interface TicketItemProps {
  ticket: Ticket;
  isNew?: boolean;
  onSelectRoom: (ticketId: string) => void;
  onViewDetail?: (ticketId: string) => void;
}

const TicketItem: React.FC<TicketItemProps> = ({ ticket, isNew, onSelectRoom, onViewDetail }) => {
  const isAvailable = ticket.status === 'available';

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden relative shadow-sm ${
        isAvailable ? 'border-2 border-[#ba0014]' : 'border border-[#de9ca4]/30'
      }`}
      style={{
        boxShadow: isAvailable ? '0 0 20px rgba(186,0,20,0.15)' : undefined,
        maskImage:
          'radial-gradient(circle at left, transparent 12px, black 13px), radial-gradient(circle at right, transparent 12px, black 13px)',
        WebkitMaskImage:
          'radial-gradient(circle at left, transparent 12px, black 13px), radial-gradient(circle at right, transparent 12px, black 13px)',
      }}
    >
      {isNew && (
        <div className="absolute top-0 right-0 bg-[#ba0014] text-white text-[9px] font-black px-2 py-0.5 rounded-bl-lg uppercase tracking-widest">
          Mới mua
        </div>
      )}

      <div className="p-5">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <p className={`text-[10px] font-bold uppercase tracking-tight ${isAvailable ? 'text-[#ba0014]' : 'text-[#a1676e]'}`}>
              Mã số may mắn
            </p>
            <h4 className="font-['Plus_Jakarta_Sans'] font-black text-2xl tracking-widest text-[#4d2128]">
              {ticket.code}
            </h4>
            <div className="flex gap-4 mt-2">
              <div>
                <p className="text-[9px] text-[#a1676e] font-bold uppercase">Ngày mua</p>
                <p className="text-xs font-semibold text-[#4d2128]">
                  {ticket.issuedAt.toLocaleDateString('vi-VN')}
                </p>
              </div>
              <div>
                <p className="text-[9px] text-[#a1676e] font-bold uppercase">Mã đơn</p>
                <p className="text-xs font-semibold text-[#4d2128]">#{ticket.orderId.slice(-7).toUpperCase()}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1 pl-4 border-l border-dashed border-[#de9ca4]">
            <button onClick={() => onViewDetail?.(ticket.id)} className="active:scale-90 transition-transform">
              <QRCodeIcon size={36} color={isAvailable ? '#ba0014' : '#9ca3af'} />
            </button>
            <span className="text-[8px] font-bold text-[#a1676e] uppercase">
              {isAvailable ? 'Scan' : 'Chi tiết'}
            </span>
          </div>
        </div>

        {isAvailable && (
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => onSelectRoom(ticket.id)}
              className="flex-1 bg-[#ba0014] text-white text-xs font-bold py-2.5 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-1.5"
            >
              <CasinoIcon size={14} color="white" />
              Chọn phòng quay
            </button>
            <button className="flex-1 bg-[#ffd709] text-[#6c5a00] text-xs font-bold py-2.5 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-1.5">
              🥤 Gọi món (Đổi nước)
            </button>
          </div>
        )}

        {!isAvailable && (
          <div className="mt-4 flex gap-2 items-center">
            <button
              onClick={() => onSelectRoom(ticket.id)}
              className="flex-1 border-2 border-[#ba0014] text-[#ba0014] text-xs font-bold py-2 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-1.5"
            >
              <CasinoIcon size={14} color="#ba0014" />
              Chọn phòng quay
            </button>
            <button
              onClick={() => onViewDetail?.(ticket.id)}
              className="flex-1 bg-zinc-100 text-zinc-500 text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
            >
              🔍 Xem chi tiết
            </button>
          </div>
        )}
      </div>

      {/* Bottom progress strip */}
      <div className="h-1.5 w-full flex overflow-hidden">
        <div className="h-full bg-[#ffd709] flex-[3]" />
        <div className="h-full bg-[#ba0014] flex-1" />
      </div>
    </div>
  );
};

// ─── CTA Section ──────────────────────────────────────────────────────────────
const CtaSection: React.FC<{ onOrder: () => void }> = ({ onOrder }) => (
  <div className="p-5 bg-[#ffdad6]/30 rounded-2xl border-2 border-dashed border-[#ff766b]/40 flex flex-col items-center text-center gap-3">
    <div className="w-12 h-12 bg-[#ba0014] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#ba0014]/20">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
      </svg>
    </div>
    <div>
      <p className="font-['Be_Vietnam_Pro'] font-bold text-[#4d2128] text-sm">
        Muốn thêm nhiều cơ hội?
      </p>
      <p className="text-xs text-[#824c54] mt-0.5">
        Mua ngay 1 đơn hàng để nhận thêm vé EcoLuck
      </p>
    </div>
    <button
      onClick={onOrder}
      className="bg-[#ba0014] text-white font-['Plus_Jakarta_Sans'] font-bold px-8 py-2.5 rounded-full text-sm active:scale-95 transition-transform shadow-md"
    >
      Mua EcoLuck Ngay
    </button>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
interface SpinPageProps {
  onGoToDrawRoom?: () => void;
  onGoToHome?: () => void;
  onViewTicket?: (ticketId: string) => void;
}

export const SpinPage: React.FC<SpinPageProps> = ({ onGoToDrawRoom, onGoToHome, onViewTicket }) => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([fetchTickets(CURRENT_USER_ID), fetchLeaderboard()]).then(([t, lb]) => {
      if (!cancelled) {
        setTickets(t);
        setLeaderboard(lb);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  const availableTickets = tickets.filter((t) => t.status === 'available');
  const otherTickets = tickets.filter((t) => t.status !== 'available').slice(0, 2);
  const displayTickets = [...availableTickets.slice(0, 2), ...otherTickets].slice(0, 4);

  return (
    <div className="space-y-6">
      <TicketHero count={availableTickets.length} />

      {leaderboard.length > 0 && <Leaderboard entries={leaderboard} />}

      <section className="space-y-4">
        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#4d2128] px-1">
          Danh sách vé của bạn
        </h3>

        {loading ? (
          <div className="space-y-3">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-36 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {displayTickets.map((ticket, idx) => (
              <TicketItem
                key={ticket.id}
                ticket={ticket}
                isNew={idx === 0 && ticket.status === 'available'}
                onSelectRoom={() => onGoToDrawRoom?.()}
                onViewDetail={(id) => onViewTicket?.(id)}
              />
            ))}
          </div>
        )}
      </section>

      <CtaSection onOrder={() => onGoToHome?.()} />
    </div>
  );
};

export default SpinPage;
