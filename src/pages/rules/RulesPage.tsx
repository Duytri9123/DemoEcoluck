import React, { useState } from 'react';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { CORE_RULES, FAQ_ITEMS } from './utils';

interface RulesPageProps {
  onBack: () => void;
  onStartPlaying?: () => void;
}

export const RulesPage: React.FC<RulesPageProps> = ({ onBack, onStartPlaying }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar showBack onBack={onBack} title="Thể lệ / luật chơi" />

      <main className="pt-16 pb-10 px-4 max-w-lg mx-auto space-y-5">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl bg-[#ba0014] h-44 flex items-center justify-center">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#ffd709,transparent)]" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#ffd709]/30 rounded-full blur-2xl" />
          <div className="z-10 text-center">
            <div className="w-16 h-16 rounded-full bg-[#ffd709] flex items-center justify-center mx-auto mb-3 shadow-lg">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#6c5a00">
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
              </svg>
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-3xl text-white tracking-tight">📜 Thể lệ</h2>
          </div>
        </section>

        {/* Core rules */}
        <section>
          <div className="bg-[#ffd2d6] rounded-t-2xl px-5 py-3">
            <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#ba0014] uppercase tracking-widest text-[10px]">
              Quy định cơ bản
            </p>
          </div>
          <div className="bg-white px-6 py-6 shadow-sm"
            style={{
              maskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
              WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
            }}>
            <ul className="space-y-5">
              {CORE_RULES.map((rule, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#ffeced] flex items-center justify-center text-lg flex-shrink-0">
                    {rule.icon}
                  </div>
                  <span className="text-base font-semibold text-[#4d2128]">- {rule.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#ffd2d6] rounded-b-2xl px-5 py-3 text-center">
            <span className="text-[10px] font-medium text-[#824c54] italic">
              Vui lòng đọc kỹ trước khi tham gia quay số
            </span>
          </div>
        </section>

        {/* Info cards */}
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-[#ffeced] p-5 rounded-2xl border-l-4 border-[#ba0014]">
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[#ba0014] mb-2 text-sm">Cách nhận vé</h3>
            <p className="text-sm text-[#824c54] leading-relaxed">
              Mỗi đơn hàng thành công có chứa các món ăn trong danh mục "LUCKY MENU" sẽ được hệ thống tự động quy đổi thành vé dự thưởng.
            </p>
          </div>
          <div className="bg-[#ffd709]/20 p-5 rounded-2xl border-l-4 border-[#6c5a00]">
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[#6c5a00] mb-2 text-sm">Thời hạn dùng</h3>
            <p className="text-sm text-[#824c54] leading-relaxed">
              Vé có giá trị sử dụng trong vòng 24 giờ kể từ khi đơn hàng được hoàn tất. Quá thời gian này, vé sẽ tự động hết hiệu lực.
            </p>
          </div>
          <div className="bg-[#ffd2d6] p-5 rounded-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#ffd709]/20 to-transparent" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-md">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUdkTV5MUNlBfLj4qG1gx_psS86pz-gDMVoIUqV18QqE2sFKU8Yv5KBem1yO47VeEJwINYuPKcld6wQqt6my4dcgP-0ZGNnKCiLww5pAEC5wH_PgNkMRfiqbuv4-pMmt5zBeY9rUFaYkVKOmdA23-85ILRfgCNSCKBXb9y6LI7tPlDJF_W8MLXsACDprF7KWv3a1NeK5ELsGBBGc88Mgkr2l7Ge4ERCiQ38RXawf142I3upoxiH_Z1m_S_8gjjoNmAa60Y7JYi9Nkt"
                  alt="Prize wheel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-sm">Cơ cấu giải thưởng</h3>
                <p className="text-xs text-[#824c54] mt-1 leading-relaxed">
                  Hàng ngàn voucher giảm giá lên đến 50% và các phần quà hiện vật giá trị đang chờ đón bạn.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-[#ffd2d6]/20">
          <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] mb-4 flex items-center gap-2 text-sm">
            ❓ Câu hỏi thường gặp
          </h4>
          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, i) => (
              <div key={i} className="border-b border-[#ffd2d6]/30 last:border-0">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center py-3 text-left"
                >
                  <span className="font-semibold text-[#4d2128] text-sm pr-4">{faq.question}</span>
                  <svg
                    width="18" height="18" viewBox="0 0 24 24" fill="#824c54"
                    className={`flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
                {openFaq === i && (
                  <p className="text-sm text-[#824c54] pb-3 leading-relaxed">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <button
          onClick={onStartPlaying}
          className="w-full bg-[#ba0014] text-white py-4 rounded-2xl font-['Plus_Jakarta_Sans'] font-extrabold text-base shadow-lg shadow-[#ba0014]/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          BẮT ĐẦU CHƠI NGAY 🎉
        </button>
      </main>
    </div>
  );
};

export default RulesPage;
