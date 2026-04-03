import type { Order, OrderStatus, CartItem } from '../types';
import { MOCK_ORDERS, MOCK_STORES } from '../data/mockData';
import { generateId, delay } from '../utils/helpers';
import { ticketService } from './ticketService';

let orders: Order[] = [...MOCK_ORDERS];

export const orderService = {
  async getOrders(userId: string): Promise<Order[]> {
    await delay();
    return orders.filter((o) => o.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    await delay();
    return orders.find((o) => o.id === orderId) ?? null;
  },

  async getOrdersByStatus(userId: string, status: OrderStatus): Promise<Order[]> {
    await delay();
    return orders.filter((o) => o.userId === userId && o.status === status);
  },

  async placeOrder(userId: string, storeId: string, items: CartItem[], note?: string): Promise<Order> {
    await delay();
    if (!items || items.length === 0) throw new Error('Đơn hàng phải có ít nhất 1 món');

    const store = MOCK_STORES.find((s) => s.id === storeId);
    if (!store) throw new Error('Cửa hàng không tồn tại');

    const totalAmount = items.reduce((sum, ci) => sum + ci.menuItem.price * ci.quantity, 0);
    const now = new Date();

    const newOrder: Order = {
      id: generateId('order'),
      userId,
      storeId,
      storeName: store.name,
      items: items.map((ci) => ({
        menuItemId: ci.menuItem.id,
        name: ci.menuItem.name,
        price: ci.menuItem.price,
        quantity: ci.quantity,
      })),
      totalAmount,
      ticketsEarned: store.ticketsPerOrder,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
      note,
    };

    orders = [...orders, newOrder];

    // Tự động phát vé
    await ticketService.issueTickets(userId, newOrder.id, store.ticketsPerOrder);

    return newOrder;
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order> {
    await delay();
    const order = orders.find((o) => o.id === orderId);
    if (!order) throw new Error('Đơn hàng không tồn tại');

    const updated: Order = { ...order, status, updatedAt: new Date() };
    orders = orders.map((o) => (o.id === orderId ? updated : o));
    return updated;
  },

  async cancelOrder(orderId: string): Promise<Order> {
    await delay();
    const order = orders.find((o) => o.id === orderId);
    if (!order) throw new Error('Đơn hàng không tồn tại');
    if (order.status !== 'pending' && order.status !== 'confirmed') {
      throw new Error('Chỉ có thể hủy đơn hàng đang chờ xác nhận hoặc đã xác nhận');
    }

    const updated: Order = { ...order, status: 'cancelled', updatedAt: new Date() };
    orders = orders.map((o) => (o.id === orderId ? updated : o));
    return updated;
  },
};
