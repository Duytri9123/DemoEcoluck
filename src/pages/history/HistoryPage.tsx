import React, { useEffect, useState } from 'react';
import { fetchHistory } from './utils';
import type { HistoryItem } from './utils';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { formatCurrency } from '../../utils/helpers';

const CURRENT_USER_ID = 'user-001';

interface HistoryPageProps {
  onBack: () => void;
  onViewTicket?: (ticketId: string) => void;
}

const HistoryCard: React.FC<{ item: HistoryItem; active?: boolean; onViewDetail?: () => void }> = ({ item, active, onViewDetail }) => (
  <div
    className={`rounded-2xl overflow-hidden shadow-sm transition-all ${active ? '' : 'opacity-50 grayscale'}`}
    style={{
      maskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
      WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
    }}
  >
    {/* Top colored band */}
    <div
      className="px-4 py-3 flex items-center justify-between"
      style={{ background: active ? 'linear-gradient(135deg, #ba0014, #7a000d)' : '#888' }}
    >
      <div>
        <p className="text-white/70 text-[9px] font-bold uppercase tracking-widest">
          {item.drawnAt.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
        </p>
        <p className="text-white font-['Plus_Jakarta_Sans'] font-bold text-sm">{item.roomName}</p>
      </div>
      {item.isWinner && (
        <span className="bg-[#ffd709] text-[#6c5a00] text-[9px] font-black px-2 py-1 rounded-full uppercase">
          🏆 Trúng!
        </span>
      )}
    </div>

    {/* Body */}
    <div className="bg-white px-4 py-3 space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#824c54]">Người thắng</p>
          <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-sm">{item.winnerName}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#824c54]">Giải thưởng</p>
          <p className="font-['Plus_Jakarta_Sans'] font-black text-[#ba0014]">{formatCurrency(item.prizeValue)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-[#ffd2d6]/30">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#824c54]">Mã may mắn</p>
          <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#6c5a00] tracking-widest">{item.luckyCode}</p>
        </div>
        {active && (
          <button onClick={onViewDetail} className="text-[#ba0014] text-xs font-bold underline">Xem chi tiết</button>
        )}
      </div>
    </div>
  </div>
);

export const HistoryPage: React.FC<HistoryPageProps> = ({ onBack, onViewTicket }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory(CURRENT_USER_ID).then((h) => {
      setHistory(h);
      setLoading(false);
    });
  }, []);

  const wins = history.filter((h) => h.isWinner);
  const totalValue = wins.reduce((sum, h) => sum + h.prizeValue, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
        <TopAppBar showBack onBack={onBack} title="Lịch sử" />
        <main className="pt-16 pb-10 px-4 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl h-28 animate-pulse" />
          ))}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={onBack} title="Lịch sử" />

      <main className="pt-16 pb-10 space-y-5">
        {/* Hero */}
        <div
          className="mx-4 rounded-2xl p-6 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #ba0014 0%, #4d2128 100%)' }}
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#ffd709]/10 rounded-full -ml-8 -mb-8" />
          <div className="relative">
            <p className="text-[#ffd709] text-[10px] font-black uppercase tracking-widest mb-1">Thành tích của bạn</p>
            <h1 className="font-['Plus_Jakarta_Sans'] text-3xl font-black text-white">
              {wins.length} Lần trúng giải
            </h1>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 text-[9px] font-bold uppercase tracking-wider">Tổng giá trị</p>
                <p className="font-['Plus_Jakarta_Sans'] font-black text-white text-base mt-0.5">
                  {formatCurrency(totalValue)}
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 text-[9px] font-bold uppercase tracking-wider">Hạng may mắn</p>
                <p className="font-['Plus_Jakarta_Sans'] font-black text-[#ffd709] text-base mt-0.5">
                  #{wins.length > 0 ? 4 : '--'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section header */}
        <div className="px-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-5 bg-[#ba0014] rounded-full" />
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128]">Kết quả gần đây</h2>
          </div>
        </div>

        {/* History list */}
        <div className="px-4 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="text-5xl">📋</div>
              <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128]">Chưa có lịch sử</p>
              <p className="text-[#824c54] text-sm">Tham gia phòng quay số để bắt đầu!</p>
            </div>
          ) : (
            history.map((item, i) => (
              <HistoryCard
                key={item.roomId}
                item={item}
                active={i === 0}
                onViewDetail={() => item.ticketId && onViewTicket?.(item.ticketId)}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};
