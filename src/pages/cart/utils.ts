import { orderService } from '../../services/orderService';
import type { CartItem, Order } from '../../types';

export const CURRENT_USER_ID = 'user-001';
export const DEFAULT_STORE_ID = 'store-001';

export type PaymentMethod = 'cash' | 'online';

export async function placeOrder(
  items: CartItem[],
  paymentMethod: PaymentMethod
): Promise<Order> {
  // paymentMethod sẽ được gửi lên API sau
  void paymentMethod;
  return orderService.placeOrder(CURRENT_USER_ID, DEFAULT_STORE_ID, items);
}

/** Tính số vé nhận được từ giỏ hàng (1 vé / món) */
export function calcTicketsEarned(items: CartItem[]): number {
  return items.reduce((sum, ci) => sum + ci.quantity, 0);
}
