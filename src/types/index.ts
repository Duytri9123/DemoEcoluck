// EcoLuck App - TypeScript Domain Types

export type TicketStatus = 'available' | 'locked' | 'used' | 'expired' | 'won' | 'lost';
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
export type RoomStatus = 'waiting' | 'filling' | 'full' | 'drawing' | 'completed' | 'cancelled';
export type NotificationType = 'ticket' | 'order' | 'draw' | 'system' | 'promotion';

export interface User {
  id: string;
  zaloId: string;
  displayName: string;
  phone: string;
  avatarUrl: string;
  ticketBalance: number;
  totalOrders: number;
  totalWins: number;
  joinedAt: Date;
}

export interface Ticket {
  id: string;
  code: string;
  userId: string;
  orderId: string;
  roomId?: string;
  status: TicketStatus;
  issuedAt: Date;
  expiresAt: Date;
  lockedAt?: Date;
  usedAt?: Date;
}

export interface TicketLedgerEntry {
  id: string;
  userId: string;
  ticketId: string;
  action: 'issued' | 'locked' | 'used' | 'expired' | 'refunded';
  timestamp: Date;
  note?: string;
}

export interface RoomParticipant {
  userId: string;
  displayName: string;
  avatarUrl: string;
  ticketCount: number;
  joinedAt: Date;
}

export interface DrawResult {
  roomId: string;
  winnerId: string;
  winnerName: string;
  winnerTicketCode: string;
  drawnAt: Date;
  prizeDescription: string;
}

export interface DrawRoom {
  id: string;
  name: string;
  description: string;
  maxTickets: number;
  currentTickets: number;
  prizeDescription: string;
  prizeValue: number;
  status: RoomStatus;
  participants: RoomParticipant[];
  drawResult?: DrawResult;
  createdAt: Date;
  scheduledDrawAt?: Date;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
  logoUrl: string;
  coverUrl: string;
  rating: number;
  reviewCount: number;
  isOpen: boolean;
  openHours: string;
  categories: string[];
  ticketsPerOrder: number;
}

export interface MenuItem {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  isAvailable: boolean;
  tags: string[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  storeId: string;
  storeName: string;
  items: OrderItem[];
  totalAmount: number;
  ticketsEarned: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  deliveryAddress?: string;
  note?: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: Date;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl: string;
  totalWins: number;
  totalTicketsUsed: number;
}
