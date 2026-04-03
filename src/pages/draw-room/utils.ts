import { drawRoomService } from '../../services/drawRoomService';
import { ticketService } from '../../services/ticketService';
import type { DrawRoom, Ticket } from '../../types';

export const CURRENT_USER_ID = 'user-001';

export async function fetchRooms(): Promise<DrawRoom[]> {
  return drawRoomService.getRooms();
}

export async function fetchAvailableTickets(userId: string): Promise<Ticket[]> {
  return ticketService.getAvailableTickets(userId);
}

export async function joinRoom(roomId: string, ticketIds: string[]): Promise<DrawRoom> {
  return drawRoomService.joinRoom(roomId, CURRENT_USER_ID, ticketIds);
}
