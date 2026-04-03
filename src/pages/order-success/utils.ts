import type { Order } from '../../types';

export function getTicketsEarned(order: Order): number {
  return order.ticketsEarned;
}

export function formatOrderCode(orderId: string): string {
  return '#LB-' + orderId.slice(-4).toUpperCase();
}
