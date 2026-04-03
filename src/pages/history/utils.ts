import { drawRoomService } from '../../services/drawRoomService';
import type { DrawRoom } from '../../types';

export interface HistoryItem {
  roomId: string;
  roomName: string;
  prizeDescription: string;
  prizeValue: number;
  drawnAt: Date;
  isWinner: boolean;
  winnerName: string;
  winnerTicketCode: string;
  luckyCode?: string;
  ticketId?: string;
}

export async function fetchHistory(userId: string): Promise<HistoryItem[]> {
  const rooms = await drawRoomService.getRooms();
  const completed = rooms.filter((r) => r.status === 'completed' && r.drawResult);
  return completed.map((r): HistoryItem => ({
    roomId: r.id,
    roomName: r.name,
    prizeDescription: r.prizeDescription,
    prizeValue: r.prizeValue,
    drawnAt: r.drawResult!.drawnAt,
    isWinner: r.drawResult!.winnerId === userId,
    winnerName: r.drawResult!.winnerName,
    winnerTicketCode: r.drawResult!.winnerTicketCode,
    luckyCode: r.drawResult!.winnerTicketCode,
  }));
}
