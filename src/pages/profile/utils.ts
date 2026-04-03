import { userService } from '../../services/userService';
import type { User } from '../../types';

export const CURRENT_USER_ID = 'user-001';

export interface UserStats {
  totalOrders: number;
  totalWins: number;
  ticketBalance: number;
}

export async function fetchCurrentUser(): Promise<User | null> {
  return userService.getCurrentUser();
}

export async function fetchUserStats(userId: string): Promise<UserStats> {
  return userService.getUserStats(userId);
}

export const MENU_ITEMS = [
  { icon: 'shopping_bag', label: 'Đơn hàng của tôi', href: '#orders' },
  { icon: 'local_activity', label: 'Lịch sử trúng thưởng', href: '#history' },
  { icon: 'gavel', label: 'Phòng của tôi', href: '#my-rooms' },
  { icon: 'description', label: 'Thể lệ chương trình', href: '#rules' },
  { icon: 'help_center', label: 'Hỗ trợ', href: '#support' },
] as const;
