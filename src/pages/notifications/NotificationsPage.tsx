import React, { useEffect, useState } from 'react';
import { fetchNotifications, markAllRead, markOneRead } from './utils';
import { TopAppBar } from '../../components/layout/TopAppBar';
import type { Notification, NotificationType } from '../../types';

const CURRENT_USER_ID = 'user-001';

interface NotificationsPageProps {
  onBack: () => void;
  onNavigate?: (url: string) => void;
}

type FilterTab = 'all' | 'unread' | 'promotion' | 'system';

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'unread', label: 'Chưa đọc' },
  { id: 'promotion', label: 'Khuyến mãi' },
  { id: 'system', label: 'Hệ thống' },
];

function getIconBg(type: NotificationType): string {
  switch (type) {
    case 'draw': return 'bg-[#ffeced]';
    case 'ticket': return 'bg-[#fff0f5]';
    case 'promotion': return 'bg-[#ffd709]/20';
    case 'system': return 'bg-[#e8f4fd]';
    default: return 'bg-[#ffeced]';
  }
}

function getIconColor(type: NotificationType): string {
  switch (type) {
    case 'draw': return 'text-[#ba0014]';
    case 'ticket': return 'text-pink-500';
    case 'promotion': return 'text-[#6c5a00]';
    case 'system': return 'text-blue-500';
    default: return 'text-[#ba0014]';
  }
}

function getIcon(type: NotificationType): string {
  switch (type) {
    case 'draw': return '🎰';
    case 'order': return '📦';
    case 'ticket': return '🎟';
    case 'promotion': return '🎁';
    case 'system': return '📢';
    default: return '🔔';
  }
}

function formatTime(date: Date): string {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'VỪA XONG';
  if (mins < 60) return `${mins} phút trước`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} giờ trước`;
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
}

function isToday(date: Date): boolean {
  const now = new Date();
  return date.toDateString() === now.toDateString();
}

function isYesterday(date: Date): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return date.toDateString() === yesterday.toDateString();
}

const NotifItem: React.FC<{ notif: Notification; onRead: (id: string) => void; onNavigate?: (url: string) => void }> = ({ notif, onRead, onNavigate }) => {
  const timeStr = formatTime(notif.createdAt);
  const isJustNow = timeStr === 'VỪA XONG';

  const handleClick = () => {
    if (!notif.isRead) onRead(notif.id);
    if (notif.actionUrl) onNavigate?.(notif.actionUrl);
  };

  return (
    <div
      className={`flex gap-3 p-3 rounded-2xl transition-all cursor-pointer active:scale-[0.99] ${notif.isRead && !notif.actionUrl ? 'bg-white' : notif.isRead ? 'bg-white' : 'bg-[#ffeced]/60'}`}
      onClick={handleClick}
    >
      {/* Icon */}
      <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${getIconBg(notif.type)}`}>
        <span className={`text-lg ${getIconColor(notif.type)}`}>{getIcon(notif.type)}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className={`text-sm leading-tight ${notif.isRead ? 'text-[#4d2128]' : 'font-bold text-[#4d2128]'}`}>
            {notif.title}
          </p>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {!notif.isRead && (
              <div className="w-2 h-2 rounded-full bg-[#ba0014]" />
            )}
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
              isJustNow
                ? 'bg-[#ba0014] text-white'
                : 'bg-[#ffd2d6]/50 text-[#824c54]'
            }`}>
              {timeStr}
            </span>
          </div>
        </div>
        <p className="text-xs text-[#824c54] mt-0.5 line-clamp-2">{notif.body}</p>

        {/* CTA for win notifications */}
        {notif.type === 'draw' && !notif.isRead && (
          <button
            onClick={(e) => { e.stopPropagation(); if (notif.actionUrl) onNavigate?.(notif.actionUrl); }}
            className="mt-2 bg-[#ba0014] text-white text-[10px] font-black px-3 py-1.5 rounded-lg active:scale-95 transition-all"
          >
            Nhận quà ngay →
          </button>
        )}
      </div>
    </div>
  );
};

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ onBack, onNavigate }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications(CURRENT_USER_ID).then((n) => {
      setNotifications(n);
      setLoading(false);
    });
  }, []);

  const handleMarkAll = async () => {
    await markAllRead(CURRENT_USER_ID);
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleMarkOne = async (id: string) => {
    const updated = await markOneRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? updated : n)));
  };

  const filtered = notifications.filter((n) => {
    if (activeTab === 'unread') return !n.isRead;
    if (activeTab === 'promotion') return n.type === 'promotion';
    if (activeTab === 'system') return n.type === 'system';
    return true;
  });

  const todayItems = filtered.filter((n) => isToday(n.createdAt));
  const yesterdayItems = filtered.filter((n) => isYesterday(n.createdAt));
  const olderItems = filtered.filter((n) => !isToday(n.createdAt) && !isYesterday(n.createdAt));

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#fff4f4] font-['Be_Vietnam_Pro']">
      <TopAppBar
        showBack
        onBack={onBack}
        title="Thông báo"
        actions={
          unreadCount > 0 ? (
            <button
              onClick={handleMarkAll}
              className="text-[#ba0014] text-[10px] font-black uppercase tracking-wider bg-[#ffeced] px-3 py-1.5 rounded-full active:scale-95 transition-all"
            >
              ĐÁNH DẤU ĐÃ ĐỌC
            </button>
          ) : undefined
        }
      />

      <main className="pt-16 pb-10">
        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3 border-b border-[#ffd2d6]/30">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all active:scale-95 ${
                activeTab === tab.id
                  ? 'bg-[#ba0014] text-white'
                  : 'bg-white text-[#824c54] border border-[#ffd2d6]'
              }`}
            >
              {tab.label}
              {tab.id === 'unread' && unreadCount > 0 && (
                <span className={`ml-1.5 text-[9px] font-black px-1.5 py-0.5 rounded-full ${activeTab === 'unread' ? 'bg-white text-[#ba0014]' : 'bg-[#ba0014] text-white'}`}>
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="px-4 pt-4 space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-20 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="px-4 pt-4 space-y-5">
            {todayItems.length > 0 && (
              <section className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#824c54] px-1">HÔM NAY</p>
                {todayItems.map((n) => <NotifItem key={n.id} notif={n} onRead={handleMarkOne} onNavigate={onNavigate} />)}
              </section>
            )}

            {yesterdayItems.length > 0 && (
              <section className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#824c54] px-1">HÔM QUA</p>
                {yesterdayItems.map((n) => <NotifItem key={n.id} notif={n} onRead={handleMarkOne} onNavigate={onNavigate} />)}
              </section>
            )}

            {olderItems.length > 0 && (
              <section className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#824c54] px-1">TRƯỚC ĐÓ</p>
                {olderItems.map((n) => <NotifItem key={n.id} notif={n} onRead={handleMarkOne} onNavigate={onNavigate} />)}
              </section>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-12 space-y-3">
                <div className="text-5xl">🔔</div>
                <p className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128]">Không có thông báo</p>
                <p className="text-[#824c54] text-sm">Xem sẽ có lịch sử thông báo trong 30 ngày qua</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
