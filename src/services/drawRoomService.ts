import type { DrawRoom, DrawResult, LeaderboardEntry, RoomStatus } from '../types';
import { MOCK_DRAW_ROOMS, MOCK_LEADERBOARD, MOCK_USERS } from '../data/mockData';
import { delay } from '../utils/helpers';
import { ticketService } from './ticketService';

let rooms: DrawRoom[] = [...MOCK_DRAW_ROOMS];

export const drawRoomService = {
  async getRooms(): Promise<DrawRoom[]> {
    await delay();
    return [...rooms];
  },

  async getRoomById(roomId: string): Promise<DrawRoom | null> {
    await delay();
    return rooms.find((r) => r.id === roomId) ?? null;
  },

  async getRoomsByStatus(status: RoomStatus): Promise<DrawRoom[]> {
    await delay();
    return rooms.filter((r) => r.status === status);
  },

  async joinRoom(roomId: string, userId: string, ticketIds: string[]): Promise<DrawRoom> {
    await delay();
    const room = rooms.find((r) => r.id === roomId);
    if (!room) throw new Error('Phòng không tồn tại');
    if (room.status !== 'waiting' && room.status !== 'filling') {
      throw new Error('Phòng không ở trạng thái cho phép tham gia');
    }
    if (room.currentTickets + ticketIds.length > room.maxTickets) {
      throw new Error('Phòng đã đầy');
    }

    // Lock tất cả tickets
    for (const ticketId of ticketIds) {
      await ticketService.lockTicket(ticketId, roomId);
    }

    const user = MOCK_USERS.find((u) => u.id === userId);
    const existingParticipant = room.participants.find((p) => p.userId === userId);

    const updatedParticipants = existingParticipant
      ? room.participants.map((p) =>
          p.userId === userId
            ? { ...p, ticketCount: p.ticketCount + ticketIds.length }
            : p
        )
      : [
          ...room.participants,
          {
            userId,
            displayName: user?.displayName ?? 'Người dùng',
            avatarUrl: user?.avatarUrl ?? '',
            ticketCount: ticketIds.length,
            joinedAt: new Date(),
          },
        ];

    const newCurrentTickets = room.currentTickets + ticketIds.length;
    const newStatus: RoomStatus = newCurrentTickets >= room.maxTickets ? 'full' : 'filling';

    const updated: DrawRoom = {
      ...room,
      currentTickets: newCurrentTickets,
      status: newStatus,
      participants: updatedParticipants,
    };

    rooms = rooms.map((r) => (r.id === roomId ? updated : r));
    return updated;
  },

  async getDrawResult(roomId: string): Promise<DrawResult | null> {
    await delay();
    const room = rooms.find((r) => r.id === roomId);
    return room?.drawResult ?? null;
  },

  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    await delay();
    return [...MOCK_LEADERBOARD].sort((a, b) => b.totalWins - a.totalWins);
  },
};
