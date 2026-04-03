import { drawRoomService } from '../../services/drawRoomService';
import type { DrawResult, DrawRoom } from '../../types';
import { formatDate } from '../../utils/helpers';

export interface ResultHistoryItem {
  date: string;
  winnerName: string;
  winnerPhone: string;
  ticketCode: string;
}

export async function fetchLatestResult(): Promise<DrawResult | null> {
  return drawRoomService.getDrawResult('room-003');
}

export async function fetchResultHistory(): Promise<ResultHistoryItem[]> {
  const rooms: DrawRoom[] = await drawRoomService.getRooms();
  return rooms
    .filter((r) => r.status === 'completed' && r.drawResult)
    .map((r) => ({
      date: formatDate(r.scheduledDrawAt ?? r.createdAt),
      winnerName: r.drawResult!.winnerName,
      winnerPhone: '***' + Math.floor(1000 + Math.random() * 9000),
      ticketCode: r.drawResult!.winnerTicketCode,
    }));
}
