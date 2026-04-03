import { ticketService } from '../../services/ticketService';
import { drawRoomService } from '../../services/drawRoomService';
import type { Ticket, LeaderboardEntry } from '../../types';

export const CURRENT_USER_ID = 'user-001';

/** Fetch vé của user hiện tại */
export async function fetchTickets(userId: string): Promise<Ticket[]> {
  return ticketService.getTickets(userId);
}

/** Fetch bảng xếp hạng */
export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  return drawRoomService.getLeaderboard();
}
