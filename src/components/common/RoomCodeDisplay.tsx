import React, { useState } from 'react';

interface RoomCodeDisplayProps {
  code: string;
  onShare?: () => void;
}

export const RoomCodeDisplay: React.FC<RoomCodeDisplayProps> = ({ code, onShare }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm text-center space-y-4">
      {/* Success icon */}
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#16a34a">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      </div>

      <p className="text-[#824c54] text-sm">Phòng đã được tạo thành công!</p>

      {/* Code cells */}
      <div className="bg-[#fff4f4] rounded-2xl p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#824c54] mb-3">Mã phòng</p>
        <div className="flex items-center justify-center gap-2">
          {code.split('').map((char, i) => (
            <div key={i} className="w-10 h-12 bg-white rounded-xl border-2 border-[#ffd2d6] flex items-center justify-center">
              <span className="font-['Plus_Jakarta_Sans'] font-black text-xl text-[#ba0014]">{char}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={handleCopy}
          className="flex-1 py-3 rounded-xl bg-[#ffeced] text-[#ba0014] font-bold text-sm active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              Đã sao chép
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
              </svg>
              Sao chép
            </>
          )}
        </button>
        <button
          onClick={onShare}
          className="flex-1 py-3 rounded-xl bg-[#ffd709] text-[#6c5a00] font-bold text-sm active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
          </svg>
          Chia sẻ Zalo
        </button>
      </div>

      {/* Info */}
      <div className="bg-[#ffd709]/20 rounded-2xl p-4 flex gap-3 text-left">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#6c5a00" className="flex-shrink-0 mt-0.5">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
        </svg>
        <div>
          <p className="font-bold text-[#6c5a00] text-xs">Phòng có hiệu lực trong 24 giờ</p>
          <p className="text-[#6c5a00]/70 text-xs mt-0.5">Chia sẻ mã phòng cho bạn bè để họ tham gia.</p>
        </div>
      </div>
    </div>
  );
};

export default RoomCodeDisplay;
