import { drawRoomService } from '../../services/drawRoomService';
import { ticketService } from '../../services/ticketService';
import type { DrawRoom, Ticket } from '../../types';

export const CURRENT_USER_ID = 'user-001';

export async function fetchActiveRoom(): Promise<DrawRoom | null> {
  const rooms = await drawRoomService.getRooms();
  return rooms.find((r) => r.status === 'filling' || r.status === 'waiting') ?? null;
}

export async function fetchUserTickets(userId: string): Promise<Ticket[]> {
  return ticketService.getTickets(userId);
}

// Activity feed mock — sẽ thay bằng API sau
export interface ActivityItem {
  id: string;
  name: string;
  ticketCount: number;
  timeAgo: string;
  avatarUrl: string;
  ticketCode: string;
}

export const MOCK_ACTIVITY: ActivityItem[] = [
  {
    id: '1',
    name: 'Minh Anh',
    ticketCount: 2,
    timeAgo: '2 phút trước',
    avatarUrl: 'https://i.pravatar.cc/150?img=2',
    ticketCode: '#7729',
  },
  {
    id: '2',
    name: 'Thuỳ Dương',
    ticketCount: 5,
    timeAgo: '5 phút trước',
    avatarUrl: 'https://i.pravatar.cc/150?img=5',
    ticketCode: '#7734',
  },
];
