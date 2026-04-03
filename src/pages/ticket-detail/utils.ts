import { ticketService } from '../../services/ticketService';
import type { Ticket } from '../../types';

export async function fetchTicketById(ticketId: string): Promise<Ticket | null> {
  return ticketService.getTicketById(ticketId);
}

export function getStatusLabel(ticket: Ticket): string {
  if (ticket.roomId) return `Đã vào phòng ${ticket.roomId.slice(-6).toUpperCase()}`;
  switch (ticket.status) {
    case 'available': return 'Sẵn sàng sử dụng';
    case 'locked': return 'Đã khóa';
    case 'used': return 'Đã sử dụng';
    case 'expired': return 'Hết hạn';
    case 'won': return 'Đã trúng thưởng';
    case 'lost': return 'Không trúng';
    default: return ticket.status;
  }
}

export function getStatusColor(status: Ticket['status']): string {
  switch (status) {
    case 'available': return '#ba0014';
    case 'locked': return '#6c5a00';
    case 'won': return '#ffd709';
    default: return '#824c54';
  }
}
