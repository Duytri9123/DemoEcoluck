import React, { useEffect, useState } from 'react';
import { fetchLatestResult, fetchResultHistory, type ResultHistoryItem } from './utils';
import type { DrawResult } from '../../types';

// ─── Winner Spotlight ─────────────────────────────────────────────────────────
const WinnerSpotlight: React.FC<{ result: DrawResult }> = ({ result }) => (
  <section className="relative mb-8">
    <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#ffd709] opacity-20 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#ff766b] opacity-20 blur-3xl rounded-full pointer-events-none" />
    <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#ffd2d6]/20 flex flex-col items-center text-center relative overflow-hidden">
      {/* Avatar */}
      <div className="relative mb-5">
        <div className="absolute inset-0 bg-[#ffd709] blur-xl opacity-50 rounded-full scale-110 pointer-events-none" />
        <div className="relative w-28 h-28 rounded-full p-1 shadow-xl"
          style={{ background: 'linear-gradient(135deg, #6c5a00, #ffd709)' }}>
          <img
            src="https://i.pravatar.cc/150?img=1"
            alt={result.winnerName}
            className="w-full h-full rounded-full border-4 border-white object-cover"
          />
        </div>
        <div className="absolute -bottom-2 right-0 bg-[#ffd709] text-[#6c5a00] w-9 h-9 flex items-center justify-center rounded-full shadow-lg border-2 border-white">
          🏆
        </div>
      </div>

      <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-xl text-[#4d2128]">
        {result.winnerName} (***1234)
      </h3>
      <p className="text-[#6c5a00] font-bold uppercase tracking-widest text-xs mt-1">
        Quán quân đợt này
      </p>

      {/* Ticket receipt */}
      <div className="mt-6 w-full"
        style={{
          maskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
          WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
        }}>
        <div className="bg-[#ffd2d6]/30 p-1 rounded-xl">
          <div className="bg-white p-5 rounded-xl border-y border-dashed border-[#de9ca4]/40">
            <div className="flex justify-between mb-3">
              <span className="text-[9px] font-black text-[#824c54] uppercase tracking-tight">Result Receipt</span>
              <span className="text-[9px] font-black text-[#824c54] uppercase tracking-tight">Verified Result</span>
            </div>
            <div className="py-4 border-y border-zinc-100 flex flex-col items-center">
              <p className="text-xs text-[#824c54] font-medium mb-1">Mã vé trúng</p>
              <p className="font-['Plus_Jakarta_Sans'] font-black text-4xl text-[#ba0014] tracking-widest italic">
                {result.winnerTicketCode}
              </p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <div>
                <p className="text-[9px] text-[#824c54] uppercase">Draw Date</p>
                <p className="text-xs font-bold text-[#4d2128]">
                  {result.drawnAt.toLocaleDateString('vi-VN')}
                </p>
              </div>
              <div className="w-11 h-11 bg-[#ffeced] rounded-xl flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#ba0014">
                  <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zm8-2v8h8V3h-8zm6 6h-4V5h4v4zM3 21h8v-8H3v8zm2-6h4v4H5v-4zm13-2h-2v2h-2v2h2v2h2v-2h2v-2h-2v-2zm-2 6h2v2h-2v-2zm2-10h2v2h-2V9z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── History List ─────────────────────────────────────────────────────────────
const HistoryList: React.FC<{ items: ResultHistoryItem[]; onViewAll?: () => void; onViewItem?: () => void }> = ({ items, onViewAll, onViewItem }) => (
  <section className="space-y-4">
    <div className="flex items-center justify-between px-1">
      <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#4d2128]">Lịch sử kết quả</h3>
      <button onClick={onViewAll} className="text-[#ba0014] font-bold text-sm active:scale-95 transition-transform">Xem tất cả</button>
    </div>

    <div className="bg-[#ffeced] rounded-2xl overflow-hidden">
      {items.map((item, idx) => (
        <div
          key={idx}
          onClick={onViewItem}
          className={`flex items-center gap-3 p-4 cursor-pointer active:bg-[#ffd2d6]/40 transition-colors ${idx < items.length - 1 ? 'border-b border-white/50' : ''}`}
        >
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
            📅
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-[#824c54] uppercase leading-none mb-0.5">
              Đợt quay {item.date}
            </p>
            <p className="font-bold text-[#4d2128] text-sm truncate">
              {item.winnerName} ({item.winnerPhone})
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-[9px] font-bold text-[#6c5a00] uppercase leading-none mb-0.5">Mã vé</p>
            <p className="font-['Plus_Jakarta_Sans'] font-black text-[#4d2128] tracking-wide">{item.ticketCode}</p>
          </div>
        </div>
      ))}
    </div>

    {/* Transparency footer */}
    <div className="p-5 bg-[#ffd709]/20 rounded-2xl border border-[#ffd709]/50 flex items-start gap-3">
      <span className="text-lg flex-shrink-0">🛡️</span>
      <div>
        <h4 className="font-bold text-[#6c5a00] mb-1 text-sm">Cam kết minh bạch</h4>
        <p className="text-xs text-[#824c54] leading-relaxed">
          Mọi kết quả quay thưởng đều được ghi nhận công khai và ngẫu nhiên thông qua hệ thống blockchain bảo mật tuyệt đối.
        </p>
      </div>
    </div>
  </section>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
interface ResultsPageProps {
  onViewHistory?: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ onViewHistory }) => {  const [result, setResult] = useState<DrawResult | null>(null);
  const [history, setHistory] = useState<ResultHistoryItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchLatestResult(), fetchResultHistory()]).then(([r, h]) => {
      if (!cancelled) { setResult(r); setHistory(h); }
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="text-center space-y-2">
        <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl text-[#ba0014] tracking-tight">
          Trang Kết quả
        </h2>
        <p className="text-[#824c54] font-medium text-sm">Chúc mừng những người chơi may mắn!</p>
        <div className="inline-flex items-center gap-2 bg-[#ffd709]/20 text-[#6c5a00] border border-[#ffd709]/40 px-4 py-1.5 rounded-full">
          <span className="text-xs">ℹ️</span>
          <p className="text-[10px] font-bold uppercase tracking-wide">
            Quay theo ngày và theo phòng - mỗi phòng 1000 vé
          </p>
        </div>
      </header>

      {result ? (
        <WinnerSpotlight result={result} />
      ) : (
        <div className="bg-white rounded-2xl h-64 animate-pulse" />
      )}

      {history.length > 0 ? (
        <HistoryList items={history} onViewAll={onViewHistory} onViewItem={onViewHistory} />
      ) : (
        <div className="bg-white rounded-2xl h-32 animate-pulse" />
      )}
    </div>
  );
};

export default ResultsPage;
