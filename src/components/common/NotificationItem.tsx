import React from 'react';
import type { Notification } from '../../types';
import { formatRelativeTime } from '../../utils/helpers';

interface NotificationItemProps {
  notification: Notification;
  onRead?: (id: string) => void;
  onClick?: (notification: Notification) => void;
}

const TYPE_ICONS: Record<string, string> = {
  draw: '🎉',
  order: '📦',
  ticket: '🎟',
  system: '📢',
  promotion: '🎁',
};

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onRead,
  onClick,
}) => {
  const handleClick = () => {
    if (!notification.isRead) onRead?.(notification.id);
    onClick?.(notification);
  };

  return (
    <div
      onClick={handleClick}
      className={`flex items-start gap-3 p-4 cursor-pointer transition-colors hover:bg-zinc-50 active:bg-zinc-100 ${
        !notification.isRead ? 'bg-red-50/50' : ''
      }`}
    >
      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 text-lg">
        {TYPE_ICONS[notification.type] ?? '🔔'}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-0.5">
          <h4 className={`text-sm truncate ${!notification.isRead ? 'font-bold' : 'font-semibold'} text-zinc-800`}>
            {notification.title}
          </h4>
          <span className="text-[10px] text-zinc-400 flex-shrink-0 ml-2">
            {formatRelativeTime(notification.createdAt)}
          </span>
        </div>
        <p className="text-xs text-zinc-500 leading-snug line-clamp-2">{notification.body}</p>
      </div>
      {!notification.isRead && (
        <div className="w-2 h-2 bg-[#ba0014] rounded-full mt-1.5 flex-shrink-0" />
      )}
    </div>
  );
};

export default NotificationItem;
