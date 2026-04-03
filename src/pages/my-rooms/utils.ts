import { drawRoomService } from '../../services/drawRoomService';
import type { DrawRoom } from '../../types';

export async function fetchMyRooms(userId: string): Promise<DrawRoom[]> {
  const rooms = await drawRoomService.getRooms();
  return rooms.filter((r) => r.participants.some((p) => p.userId === userId));
}
