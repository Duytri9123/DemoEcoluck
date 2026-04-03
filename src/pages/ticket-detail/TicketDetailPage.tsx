import React, { useEffect, useState } from 'react';
import type { Ticket } from '../../types';
import { fetchTicketById, getStatusLabel, getStatusColor } from './utils';
import { TopAppBar } from '../../components/layout/TopAppBar';

interface TicketDetailPageProps {
  ticketId: string;
  onBack: () => void;
}

// ─── Barcode decoration ───────────────────────────────────────────────────────
const Barcode: React.FC = () => {
  const bars = [1, 2, 0.5, 1, 1, 3, 1, 0.5, 1.5, 1, 2, 0.5, 1, 1, 3, 1, 0.5, 1.5];
  return (
    <div className="mt-6 pt-6 border-t border-dashed border-[#de9ca4]/40 flex flex-col items-center">
      <div className="w-full h-12 flex items-center justify-around gap-0.5 opacity-60 mb-2">
        {bars.map((w, i) => (
          <div key={i} className="h-full bg-[#4d2128] rounded-sm" style={{ width: `${w * 4}px` }} />
        ))}
      </div>
      <p className="text-[10px] font-mono text-[#824c54] tracking-[0.4em]">8374 9283 1120</p>
    </div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
export const TicketDetailPage: React.FC<TicketDetailPageProps> = ({ ticketId, onBack }) => {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTicketById(ticketId).then((t) => { setTicket(t); setLoading(false); });
  }, [ticketId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff4f4]">
        <TopAppBar showBack onBack={onBack} title="Chi tiết vé" />
        <main className="pt-16 px-4 space-y-4">
          <div className="bg-white rounded-2xl h-48 animate-pulse" />
          <div className="bg-white rounded-2xl h-64 animate-pulse" />
        </main>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="min-h-screen bg-[#fff4f4] flex flex-col items-center justify-center">
        <TopAppBar showBack onBack={onBack} title="Chi tiết vé" />
        <p className="text-[#824c54]">Không tìm thấy vé</p>
      </div>
    );
  }

  const statusLabel = getStatusLabel(ticket);
  const statusColor = getStatusColor(ticket.status);
  const isWinner = ticket.status === 'won';

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={onBack} title="Chi tiết vé" />

      <main className="pt-16 px-4 pb-10 max-w-md mx-auto space-y-5">
        {/* Hero image */}
        <div className="rounded-2xl overflow-hidden shadow-sm">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuANfgaASezgXi0hGTa_aZwMi6joMofOAQ_DfIF3RfvfSRuoBxdAxtb6vfdvKtGvi9oUYSUSaRewZlsnzMsgBjYq3-LUzf5JGM1TJwIEt8SMdN-j6Nv6siUZQmroCJCOS8FkdOYoaIGy2dB3tEMKVn56jUszXQpQLXMhvtv-7N-wrd4XdZqTeHSuL2c8X0SREGVp7wE_EIdDa4sJe8IW8N0oyRodDMp2QM--vPyDeWull2nuWPmCC5SMuCWAI77ky4HjjUzVN1wS6D5J"
            alt="Ticket background"
            className="w-full h-44 object-cover"
          />
        </div>

        {/* Ticket card */}
        <div className="relative"
          style={{
            maskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
            WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
          }}>
          {/* Top half */}
          <div className="bg-[#ffd2d6] pt-7 pb-4 px-7">
            <div className="flex justify-between items-start mb-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#ba0014]/70 mb-0.5">Premium Entry</p>
                <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl tracking-tighter text-[#ba0014] italic">EcoLuck</h2>
              </div>
              {isWinner && (
                <div className="bg-[#ffd709] text-[#6c5a00] text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  Winner 🏆
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#ba0014">
                  <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-[9px] text-[#824c54] font-medium uppercase tracking-widest">Mã vé</p>
                <p className="font-['Plus_Jakarta_Sans'] font-bold text-2xl text-[#4d2128] tracking-widest">{ticket.code}</p>
              </div>
            </div>
          </div>

          {/* Dashed divider */}
          <div className="h-px"
            style={{ backgroundImage: 'linear-gradient(to right, #de9ca4 50%, transparent 50%)', backgroundSize: '12px 1px', backgroundRepeat: 'repeat-x' }} />

          {/* Bottom half */}
          <div className="bg-white pt-5 pb-7 px-7 shadow-xl shadow-[#ba0014]/5">
            <div className="grid grid-cols-2 gap-y-5">
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#6c5a00"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" /></svg>
                  <p className="text-[9px] text-[#824c54] font-medium uppercase tracking-widest">Ngày tạo</p>
                </div>
                <p className="font-bold text-[#4d2128] text-sm">{ticket.issuedAt.toLocaleDateString('vi-VN')}</p>
                <p className="text-[9px] text-[#824c54]">{ticket.issuedAt.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>

              <div>
                <div className="flex items-center gap-1 mb-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#6c5a00"><path d="M19 3H5c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2V5c0-1.1-.9-2-2-2z" /></svg>
                  <p className="text-[9px] text-[#824c54] font-medium uppercase tracking-widest">Phòng</p>
                </div>
                <p className="font-bold text-[#4d2128] text-sm">{ticket.roomId ? ticket.roomId.slice(-6).toUpperCase() : '—'}</p>
                <p className="text-[9px] text-[#824c54]">{ticket.roomId ? 'Diamond Hall' : 'Chưa tham gia'}</p>
              </div>

              <div className="col-span-2">
                <div className="flex items-center gap-1 mb-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#6c5a00"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
                  <p className="text-[9px] text-[#824c54] font-medium uppercase tracking-widest">Trạng thái</p>
                </div>
                <div className="flex items-center gap-2 bg-[#ffeced] px-4 py-2 rounded-xl">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: statusColor }} />
                  <p className="font-bold text-sm" style={{ color: statusColor }}>{statusLabel}</p>
                </div>
              </div>
            </div>

            <Barcode />
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button className="w-full py-4 bg-[#ba0014] text-white rounded-2xl font-['Plus_Jakarta_Sans'] font-bold text-base shadow-lg shadow-[#ba0014]/20 active:scale-95 transition-all flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" /></svg>
            Chia sẻ vé ngay
          </button>
          <button className="w-full py-4 bg-[#ffd709] text-[#6c5a00] rounded-2xl font-['Plus_Jakarta_Sans'] font-bold text-base active:scale-95 transition-all flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" /></svg>
            Lưu vào máy
          </button>
        </div>

        {/* Bento info */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#ffe1e3] p-4 rounded-2xl flex flex-col gap-2">
            <span className="text-xl">⭐</span>
            <p className="text-[10px] font-bold text-[#4d2128] uppercase tracking-wider">Ưu đãi</p>
            <p className="text-xs text-[#824c54] leading-relaxed">Giảm 5% cho lượt tham gia tiếp theo.</p>
          </div>
          <div className="bg-[#ffeced] p-4 rounded-2xl flex flex-col gap-2 border border-[#ba0014]/5">
            <span className="text-xl">🕐</span>
            <p className="text-[10px] font-bold text-[#4d2128] uppercase tracking-wider">Lịch sử</p>
            <p className="text-xs text-[#824c54] leading-relaxed">Cập nhật lần cuối 5 phút trước.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TicketDetailPage;
