import { useState } from 'react';
import { BottomNavBar } from './components/layout/BottomNavBar';
import { TopAppBar } from './components/layout/TopAppBar';
import { NotificationIcon } from './components/icons';
import { IconButton } from './components/buttons/IconButton';

type TabId = 'home' | 'chat' | 'news' | 'spin' | 'profile';

const PAGE_TITLES: Record<TabId, string> = {
  home: 'Trang chủ',
  chat: 'Chat',
  news: 'Tin tức',
  spin: 'Vòng quay',
  profile: 'Cá nhân',
};

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar
        showLogo
        actions={
          <IconButton
            icon={<NotificationIcon size={22} />}
            badge={3}
            label="Thông báo"
          />
        }
      />

      <main className="pt-16 pb-32 px-4">
        <div className="flex items-center justify-center h-64 text-zinc-400">
          <p className="text-center">
            <span className="block text-4xl mb-2">🎰</span>
            <span className="font-bold text-lg text-[#ba0014]">{PAGE_TITLES[activeTab]}</span>
            <br />
            <span className="text-sm">Trang đang được xây dựng</span>
          </p>
        </div>
      </main>

      <BottomNavBar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab as TabId)}
        notificationCount={3}
      />
    </div>
  );
}

export default App;
