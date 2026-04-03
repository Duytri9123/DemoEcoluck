import type { Ticket, TicketLedgerEntry } from '../types';
import { MOCK_TICKETS, MOCK_TICKET_LEDGER } from '../data/mockData';
import { generateId, generateTicketCode, delay } from '../utils/helpers';

// In-memory store (simulates DB)
let tickets: Ticket[] = [...MOCK_TICKETS];
let ledger: TicketLedgerEntry[] = [...MOCK_TICKET_LEDGER];

export const ticketService = {
  async getTickets(userId: string): Promise<Ticket[]> {
    await delay();
    return tickets.filter((t) => t.userId === userId);
  },

  async getTicketById(ticketId: string): Promise<Ticket | null> {
    await delay();
    return tickets.find((t) => t.id === ticketId) ?? null;
  },

  async getAvailableTickets(userId: string): Promise<Ticket[]> {
    await delay();
    return tickets.filter((t) => t.userId === userId && t.status === 'available');
  },

  async getTicketBalance(userId: string): Promise<number> {
    await delay();
    return tickets.filter((t) => t.userId === userId && t.status === 'available').length;
  },

  async issueTickets(userId: string, orderId: string, quantity: number): Promise<Ticket[]> {
    await delay();
    if (quantity <= 0) throw new Error('Số lượng vé phải lớn hơn 0');

    const now = new Date();
    const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 ngày

    const newTickets: Ticket[] = Array.from({ length: quantity }, () => ({
      id: generateId('ticket'),
      code: generateTicketCode(),
      userId,
      orderId,
      status: 'available' as const,
      issuedAt: now,
      expiresAt,
    }));

    tickets = [...tickets, ...newTickets];

    const newLedgerEntries: TicketLedgerEntry[] = newTickets.map((t) => ({
      id: generateId('ledger'),
      userId,
      ticketId: t.id,
      action: 'issued' as const,
      timestamp: now,
      note: `Đơn hàng #${orderId}`,
    }));
    ledger = [...ledger, ...newLedgerEntries];

    return newTickets;
  },

  async lockTicket(ticketId: string, roomId: string): Promise<Ticket> {
    await delay();
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) throw new Error('Vé không tồn tại');
    if (ticket.status !== 'available') throw new Error('Vé đã bị khóa hoặc không thể sử dụng');

    const now = new Date();
    const updated: Ticket = { ...ticket, status: 'locked', roomId, lockedAt: now };
    tickets = tickets.map((t) => (t.id === ticketId ? updated : t));

    ledger = [...ledger, {
      id: generateId('ledger'),
      userId: ticket.userId,
      ticketId,
      action: 'locked',
      timestamp: now,
      note: `Tham gia phòng #${roomId}`,
    }];

    return updated;
  },

  async getTicketLedger(userId: string): Promise<TicketLedgerEntry[]> {
    await delay();
    return ledger
      .filter((e) => e.userId === userId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  },
};
