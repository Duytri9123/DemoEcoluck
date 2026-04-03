import { drawRoomService } from '../../services/drawRoomService';
import type { DrawRoom } from '../../types';

export async function confirmJoinRoom(roomId: string, ticketIds: string[]): Promise<DrawRoom> {
  const userId = 'user-001';
  return drawRoomService.joinRoom(roomId, userId, ticketIds);
}
