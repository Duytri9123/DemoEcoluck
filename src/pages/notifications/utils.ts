import { notificationService } from '../../services/notificationService';
import type { Notification } from '../../types';

export async function fetchNotifications(userId: string): Promise<Notification[]> {
  return notificationService.getNotifications(userId);
}

export async function markAllRead(userId: string): Promise<void> {
  return notificationService.markAllAsRead(userId);
}

export async function markOneRead(id: string): Promise<Notification> {
  return notificationService.markAsRead(id);
}
