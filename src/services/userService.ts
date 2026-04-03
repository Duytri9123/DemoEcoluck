import type { User } from '../types';
import { MOCK_USERS } from '../data/mockData';
import { delay } from '../utils/helpers';
import { ticketService } from './ticketService';
import { orderService } from './orderService';

// Simulated current user (user-001)
const CURRENT_USER_ID = 'user-001';
let users: User[] = [...MOCK_USERS];

export const userService = {
  async getCurrentUser(): Promise<User | null> {
    await delay();
    return users.find((u) => u.id === CURRENT_USER_ID) ?? null;
  },

  async getUserById(userId: string): Promise<User | null> {
    await delay();
    return users.find((u) => u.id === userId) ?? null;
  },

  async updateProfile(
    userId: string,
    data: Partial<Pick<User, 'displayName' | 'avatarUrl'>>
  ): Promise<User> {
    await delay();
    const user = users.find((u) => u.id === userId);
    if (!user) throw new Error('Người dùng không tồn tại');

    const updated: User = { ...user, ...data };
    users = users.map((u) => (u.id === userId ? updated : u));
    return updated;
  },

  async getUserStats(userId: string): Promise<{
    totalOrders: number;
    totalWins: number;
    ticketBalance: number;
  }> {
    await delay();
    const user = users.find((u) => u.id === userId);
    if (!user) throw new Error('Người dùng không tồn tại');

    const [ticketBalance, orders] = await Promise.all([
      ticketService.getTicketBalance(userId),
      orderService.getOrders(userId),
    ]);

    return {
      totalOrders: orders.length,
      totalWins: user.totalWins,
      ticketBalance,
    };
  },
};
