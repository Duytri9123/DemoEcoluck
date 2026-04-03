import React from 'react';
import { HomeIcon, ChatIcon, NewspaperIcon, CasinoIcon, PersonIcon } from '../icons';

type TabId = 'home' | 'chat' | 'news' | 'spin' | 'profile';

interface NavTab {
  id: TabId;
  label: string;
  Icon: React.FC<{ size?: number; color?: string }>;
}

const TABS: NavTab[] = [
  { id: 'home', label: 'Trang chủ', Icon: HomeIcon },
  { id: 'chat', label: 'Chat', Icon: ChatIcon },
  { id: 'news', label: 'Tin tức', Icon: NewspaperIcon },
  { id: 'spin', label: 'Vòng quay', Icon: CasinoIcon },
  { id: 'profile', label: 'Cá nhân', Icon: PersonIcon },
];

interface BottomNavBarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  notificationCount?: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onTabChange,
  notificationCount = 0,
}) => {
  return (
    <nav className="fixed-bar fixed bottom-0 w-full z-50 bg-white/95 backdrop-blur-xl border-t border-zinc-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-[2rem]">
      <div className="flex justify-around items-center px-2 py-3 pb-8">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const showBadge = tab.id === 'news' && notificationCount > 0;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center px-3 py-1 transition-all active:scale-90 duration-200 relative ${
                isActive ? 'text-[#ba0014]' : 'text-zinc-400'
              }`}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <tab.Icon size={22} color={isActive ? '#ba0014' : '#9ca3af'} />
              <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[10px] mt-1 whitespace-nowrap">
                {tab.label}
              </span>
              {showBadge && (
                <span className="absolute top-0 right-1 w-4 h-4 bg-[#ba0014] text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavBar;
