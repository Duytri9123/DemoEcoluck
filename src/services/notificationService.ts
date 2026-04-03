import type { Notification } from '../types';
import { MOCK_NOTIFICATIONS } from '../data/mockData';
import { generateId, delay } from '../utils/helpers';

let notifications: Notification[] = [...MOCK_NOTIFICATIONS];

export const notificationService = {
  async getNotifications(userId: string): Promise<Notification[]> {
    await delay();
    return notifications
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  async getUnreadCount(userId: string): Promise<number> {
    await delay();
    return notifications.filter((n) => n.userId === userId && !n.isRead).length;
  },

  async markAsRead(notificationId: string): Promise<Notification> {
    await delay();
    const notif = notifications.find((n) => n.id === notificationId);
    if (!notif) throw new Error('Thông báo không tồn tại');

    const updated: Notification = { ...notif, isRead: true };
    notifications = notifications.map((n) => (n.id === notificationId ? updated : n));
    return updated;
  },

  async markAllAsRead(userId: string): Promise<void> {
    await delay();
    notifications = notifications.map((n) =>
      n.userId === userId ? { ...n, isRead: true } : n
    );
  },

  async createNotification(
    data: Omit<Notification, 'id' | 'createdAt' | 'isRead'>
  ): Promise<Notification> {
    await delay();
    const newNotif: Notification = {
      ...data,
      id: generateId('notif'),
      createdAt: new Date(),
      isRead: false,
    };
    notifications = [newNotif, ...notifications];
    return newNotif;
  },
};
