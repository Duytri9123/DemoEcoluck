import React, { useEffect, useState } from 'react';
import { CURRENT_USER_ID, fetchCurrentUser, fetchUserStats, MENU_ITEMS, type UserStats } from './utils';
import type { User } from '../../types';

// ─── Profile Header ───────────────────────────────────────────────────────────
const ProfileHeader: React.FC<{ user: User }> = ({ user }) => (
  <section className="relative bg-[#ffeced] rounded-2xl p-6 overflow-hidden">
    <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ff766b]/20 rounded-full blur-3xl pointer-events-none" />
    <div className="relative flex flex-col items-center text-center">
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full p-1 shadow-lg"
          style={{ background: 'linear-gradient(135deg, #ba0014, #ffd709)' }}>
          <img
            src={user.avatarUrl}
            alt={user.displayName}
            className="w-full h-full object-cover rounded-full border-4 border-white"
          />
        </div>
        <div className="absolute bottom-0 right-0 bg-[#ffd709] text-[#6c5a00] w-7 h-7 flex items-center justify-center rounded-full shadow-md border-2 border-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
        </div>
      </div>
      <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold tracking-tight text-[#4d2128]">
        {user.displayName}
      </h2>
      <p className="text-[#824c54] font-medium text-sm mt-1">
        Thành viên Kim Cương • ID: 888999
      </p>
    </div>
  </section>
);

// ─── Stats Grid ───────────────────────────────────────────────────────────────
const StatsGrid: React.FC<{ stats: UserStats }> = ({ stats }) => (
  <section className="grid grid-cols-2 gap-3">
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center justify-center border-b-4 border-[#ba0014]">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#ba0014" className="mb-2">
        <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
      </svg>
      <span className="text-[10px] font-bold uppercase tracking-wider text-[#824c54] mb-1">Tổng vé</span>
      <span className="font-['Plus_Jakarta_Sans'] text-2xl font-black text-[#4d2128]">{stats.ticketBalance}</span>
    </div>
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center justify-center border-b-4 border-[#6c5a00]">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#6c5a00" className="mb-2">
        <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2z" />
      </svg>
      <span className="text-[10px] font-bold uppercase tracking-wider text-[#824c54] mb-1">Đã trúng</span>
      <span className="font-['Plus_Jakarta_Sans'] text-2xl font-black text-[#4d2128]">{stats.totalWins} lần</span>
    </div>
  </section>
);

// ─── Special Event Card ───────────────────────────────────────────────────────
const SpecialEventCard: React.FC = () => (
  <section className="bg-white shadow-sm rounded-2xl p-5 relative overflow-hidden"
    style={{
      maskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
      WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
    }}>
    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#ff766b]/10 to-transparent pointer-events-none" />
    <div className="flex justify-between items-center relative z-10">
      <div className="space-y-1">
        <p className="text-[#ba0014] font-bold text-[10px] uppercase tracking-widest">Sự kiện đặc biệt</p>
        <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#4d2128]">Cơ hội nhận quà</h3>
        <div className="flex items-center gap-2 mt-2">
          <div className="h-2 w-28 bg-[#ffe1e3] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#6c5a00] to-[#ffd709] rounded-full" style={{ width: '75%' }} />
          </div>
          <span className="text-[10px] font-bold text-[#824c54]">75% Tiến độ</span>
        </div>
      </div>
      <div className="text-right">
        <div className="text-3xl font-['Plus_Jakarta_Sans'] font-black text-[#6c5a00] tracking-tighter">GOLDEN</div>
        <span className="text-[10px] text-[#824c54] uppercase font-medium">Chờ quay số</span>
      </div>
    </div>
  </section>
);

// ─── Menu List ────────────────────────────────────────────────────────────────
const MenuList: React.FC<{
  onNavigateHistory?: () => void;
  onNavigateMyRooms?: () => void;
  onNavigateRules?: () => void;
  onNavigateOrders?: () => void;
}> = ({ onNavigateHistory, onNavigateMyRooms, onNavigateRules, onNavigateOrders }) => (
  <section className="bg-white rounded-2xl overflow-hidden shadow-sm">
    <div className="divide-y divide-[#ffd2d6]/30">
      {MENU_ITEMS.map((item) => {
        const handleClick =
          item.icon === 'local_activity' ? onNavigateHistory
          : item.icon === 'gavel' ? onNavigateMyRooms
          : item.icon === 'description' ? onNavigateRules
          : item.icon === 'shopping_bag' ? onNavigateOrders
          : undefined;
        return (
          <button key={item.href} onClick={handleClick}
            className="w-full flex items-center justify-between p-4 hover:bg-[#fff4f4] transition-colors group text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#ffeced] text-[#ba0014] flex items-center justify-center text-lg">
                {item.icon === 'shopping_bag' && '🛍️'}
                {item.icon === 'local_activity' && '🎟️'}
                {item.icon === 'gavel' && '⚖️'}
                {item.icon === 'help_center' && '❓'}
              </div>
              <span className="font-['Be_Vietnam_Pro'] font-semibold text-[#4d2128]">{item.label}</span>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#a1676e" className="group-hover:translate-x-1 transition-transform">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </button>
        );
      })}
    </div>
  </section>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
interface ProfilePageProps {
  onNavigateHistory?: () => void;
  onNavigateMyRooms?: () => void;
  onNavigateRules?: () => void;
  onNavigateOrders?: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigateHistory, onNavigateMyRooms, onNavigateRules, onNavigateOrders }) => {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats>({ totalOrders: 0, totalWins: 0, ticketBalance: 0 });

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchCurrentUser(), fetchUserStats(CURRENT_USER_ID)]).then(([u, s]) => {
      if (!cancelled) { setUser(u); setStats(s); }
    });
    return () => { cancelled = true; };
  }, []);

  if (!user) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl h-24 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ProfileHeader user={user} />
      <StatsGrid stats={stats} />
      <SpecialEventCard />
      <MenuList
        onNavigateHistory={onNavigateHistory}
        onNavigateMyRooms={onNavigateMyRooms}
        onNavigateRules={onNavigateRules}
        onNavigateOrders={onNavigateOrders}
      />

      <footer className="pt-2 pb-4 flex flex-col items-center gap-3">
        <button className="w-full py-4 px-6 rounded-2xl bg-[#ffeced] text-[#ba0014] font-['Plus_Jakarta_Sans'] font-bold active:scale-95 transition-all flex items-center justify-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
          </svg>
          Đăng xuất
        </button>
        <div className="text-center">
          <p className="text-xs text-[#824c54] font-medium">Lucky Bites v2.4.0 • Zalo Mini App</p>
          <p className="text-[10px] text-[#a1676e]/60 mt-0.5 uppercase tracking-widest font-bold">
            Powered by Kinetic Jubilation
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ProfilePage;
