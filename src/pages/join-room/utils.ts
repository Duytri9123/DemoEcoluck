import { drawRoomService } from '../../services/drawRoomService';
import type { DrawRoom } from '../../types';

export async function lookupRoom(code: string): Promise<DrawRoom | null> {
  const rooms = await drawRoomService.getRooms();
  return rooms.find((r) => r.id.slice(-6).toUpperCase() === code.toUpperCase()) ?? null;
}

export async function joinRoomByCode(code: string, userId: string, ticketIds: string[]): Promise<DrawRoom> {
  const room = await lookupRoom(code);
  if (!room) throw new Error('Phòng không tồn tại');
  return drawRoomService.joinRoom(room.id, userId, ticketIds);
}
