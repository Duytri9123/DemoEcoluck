import type {
  User, Ticket, TicketLedgerEntry, DrawRoom, Store, MenuItem,
  Order, Notification, LeaderboardEntry
} from '../types';

// ============================================================
// MOCK USERS
// ============================================================
export const MOCK_USERS: User[] = [
  {
    id: 'user-001',
    zaloId: 'zalo-001',
    displayName: 'Nguyễn Văn Lucky',
    phone: '0901234567',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    ticketBalance: 27,
    totalOrders: 15,
    totalWins: 1,
    joinedAt: new Date('2024-01-15'),
  },
  {
    id: 'user-002',
    zaloId: 'zalo-002',
    displayName: 'Minh Anh Lê',
    phone: '0912345678',
    avatarUrl: 'https://i.pravatar.cc/150?img=2',
    ticketBalance: 452,
    totalOrders: 120,
    totalWins: 3,
    joinedAt: new Date('2023-11-01'),
  },
  {
    id: 'user-003',
    zaloId: 'zalo-003',
    displayName: 'Trần Thị Bình',
    phone: '0923456789',
    avatarUrl: 'https://i.pravatar.cc/150?img=3',
    ticketBalance: 8,
    totalOrders: 5,
    totalWins: 0,
    joinedAt: new Date('2024-03-20'),
  },
];

// ============================================================
// MOCK TICKETS
// ============================================================
export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'ticket-001',
    code: 'A8F3K2',
    userId: 'user-001',
    orderId: 'order-001',
    status: 'available',
    issuedAt: new Date('2024-05-20T10:00:00'),
    expiresAt: new Date('2024-06-19T10:00:00'),
  },
  {
    id: 'ticket-002',
    code: 'B4C1X9',
    userId: 'user-001',
    orderId: 'order-001',
    status: 'available',
    issuedAt: new Date('2024-05-20T10:00:00'),
    expiresAt: new Date('2024-06-19T10:00:00'),
  },
  {
    id: 'ticket-003',
    code: 'D7E2M5',
    userId: 'user-001',
    orderId: 'order-002',
    roomId: 'room-001',
    status: 'locked',
    issuedAt: new Date('2024-05-18T14:00:00'),
    expiresAt: new Date('2024-06-17T14:00:00'),
    lockedAt: new Date('2024-05-24T09:00:00'),
  },
  {
    id: 'ticket-004',
    code: 'F9G6H3',
    userId: 'user-001',
    orderId: 'order-002',
    roomId: 'room-002',
    status: 'used',
    issuedAt: new Date('2024-05-10T08:00:00'),
    expiresAt: new Date('2024-06-09T08:00:00'),
    usedAt: new Date('2024-05-15T12:00:00'),
  },
  {
    id: 'ticket-005',
    code: 'J1K8L4',
    userId: 'user-001',
    orderId: 'order-003',
    status: 'expired',
    issuedAt: new Date('2024-04-01T10:00:00'),
    expiresAt: new Date('2024-05-01T10:00:00'),
  },
  {
    id: 'ticket-006',
    code: 'M2N7P0',
    userId: 'user-001',
    orderId: 'order-004',
    roomId: 'room-003',
    status: 'won',
    issuedAt: new Date('2024-05-01T10:00:00'),
    expiresAt: new Date('2024-05-31T10:00:00'),
    usedAt: new Date('2024-05-10T18:00:00'),
  },
  {
    id: 'ticket-007',
    code: 'Q5R3S8',
    userId: 'user-001',
    orderId: 'order-004',
    roomId: 'room-003',
    status: 'lost',
    issuedAt: new Date('2024-05-01T10:00:00'),
    expiresAt: new Date('2024-05-31T10:00:00'),
    usedAt: new Date('2024-05-10T18:00:00'),
  },
  {
    id: 'ticket-008',
    code: 'T6U1V9',
    userId: 'user-002',
    orderId: 'order-005',
    status: 'available',
    issuedAt: new Date('2024-05-22T11:00:00'),
    expiresAt: new Date('2024-06-21T11:00:00'),
  },
  {
    id: 'ticket-009',
    code: 'W4X7Y2',
    userId: 'user-002',
    orderId: 'order-005',
    status: 'available',
    issuedAt: new Date('2024-05-22T11:00:00'),
    expiresAt: new Date('2024-06-21T11:00:00'),
  },
  {
    id: 'ticket-010',
    code: 'Z0A5B8',
    userId: 'user-003',
    orderId: 'order-006',
    status: 'available',
    issuedAt: new Date('2024-05-23T15:00:00'),
    expiresAt: new Date('2024-06-22T15:00:00'),
  },
];

// ============================================================
// MOCK TICKET LEDGER
// ============================================================
export const MOCK_TICKET_LEDGER: TicketLedgerEntry[] = [
  { id: 'ledger-001', userId: 'user-001', ticketId: 'ticket-001', action: 'issued', timestamp: new Date('2024-05-20T10:00:00'), note: 'Đơn hàng #order-001' },
  { id: 'ledger-002', userId: 'user-001', ticketId: 'ticket-002', action: 'issued', timestamp: new Date('2024-05-20T10:00:00'), note: 'Đơn hàng #order-001' },
  { id: 'ledger-003', userId: 'user-001', ticketId: 'ticket-003', action: 'issued', timestamp: new Date('2024-05-18T14:00:00'), note: 'Đơn hàng #order-002' },
  { id: 'ledger-004', userId: 'user-001', ticketId: 'ticket-003', action: 'locked', timestamp: new Date('2024-05-24T09:00:00'), note: 'Tham gia phòng ABC123' },
  { id: 'ledger-005', userId: 'user-001', ticketId: 'ticket-004', action: 'used', timestamp: new Date('2024-05-15T12:00:00'), note: 'Quay thưởng phòng 18h' },
  { id: 'ledger-006', userId: 'user-001', ticketId: 'ticket-005', action: 'expired', timestamp: new Date('2024-05-01T10:00:00'), note: 'Hết hạn sử dụng' },
  { id: 'ledger-007', userId: 'user-001', ticketId: 'ticket-006', action: 'used', timestamp: new Date('2024-05-10T18:00:00'), note: 'Trúng giải phòng 12h' },
];

// ============================================================
// MOCK DRAW ROOMS
// ============================================================
export const MOCK_DRAW_ROOMS: DrawRoom[] = [
  {
    id: 'room-001',
    name: 'Phòng 12h - Bữa Trưa Vàng',
    description: 'Phòng quay thưởng buổi trưa hàng ngày',
    maxTickets: 1000,
    currentTickets: 880,
    prizeDescription: 'Xe điện thông minh trị giá 18.000.000đ',
    prizeValue: 18000000,
    status: 'filling',
    participants: [
      { userId: 'user-001', displayName: 'Nguyễn Văn Lucky', avatarUrl: 'https://i.pravatar.cc/150?img=1', ticketCount: 3, joinedAt: new Date('2024-05-24T08:00:00') },
      { userId: 'user-002', displayName: 'Minh Anh Lê', avatarUrl: 'https://i.pravatar.cc/150?img=2', ticketCount: 20, joinedAt: new Date('2024-05-24T07:30:00') },
    ],
    createdAt: new Date('2024-05-24T00:05:00'),
    scheduledDrawAt: new Date('2024-05-24T12:00:00'),
  },
  {
    id: 'room-002',
    name: 'Phòng 18h - Đại Tiệc Tối',
    description: 'Phòng quay thưởng buổi tối hàng ngày',
    maxTickets: 1000,
    currentTickets: 120,
    prizeDescription: 'Xe điện thông minh trị giá 18.000.000đ',
    prizeValue: 18000000,
    status: 'waiting',
    participants: [
      { userId: 'user-003', displayName: 'Trần Thị Bình', avatarUrl: 'https://i.pravatar.cc/150?img=3', ticketCount: 1, joinedAt: new Date('2024-05-24T10:00:00') },
    ],
    createdAt: new Date('2024-05-24T00:05:00'),
    scheduledDrawAt: new Date('2024-05-24T18:00:00'),
  },
  {
    id: 'room-003',
    name: 'Phòng 12h - Hôm qua',
    description: 'Phòng quay thưởng đã kết thúc',
    maxTickets: 1000,
    currentTickets: 1000,
    prizeDescription: 'Xe điện thông minh trị giá 18.000.000đ',
    prizeValue: 18000000,
    status: 'completed',
    participants: [],
    drawResult: {
      roomId: 'room-003',
      winnerId: 'user-001',
      winnerName: 'Nguyễn Văn Lucky',
      winnerTicketCode: 'M2N7P0',
      drawnAt: new Date('2024-05-23T12:00:00'),
      prizeDescription: 'Xe điện thông minh trị giá 18.000.000đ',
    },
    createdAt: new Date('2024-05-23T00:05:00'),
    scheduledDrawAt: new Date('2024-05-23T12:00:00'),
  },
];

// ============================================================
// MOCK STORES
// ============================================================
export const MOCK_STORES: Store[] = [
  {
    id: 'store-001',
    name: 'KFC Nguyễn Huệ',
    address: '12 Nguyễn Huệ, Quận 1, TP.HCM',
    phone: '02812345678',
    logoUrl: 'https://via.placeholder.com/80x80?text=KFC',
    coverUrl: 'https://via.placeholder.com/400x200?text=KFC+Cover',
    rating: 4.5,
    reviewCount: 320,
    isOpen: true,
    openHours: '09:00 - 22:00',
    categories: ['Gà Rán', 'Burger', 'Đồ Uống'],
    ticketsPerOrder: 1,
  },
  {
    id: 'store-002',
    name: 'Pizza Hut Lê Lợi',
    address: '45 Lê Lợi, Quận 1, TP.HCM',
    phone: '02887654321',
    logoUrl: 'https://via.placeholder.com/80x80?text=Pizza',
    coverUrl: 'https://via.placeholder.com/400x200?text=Pizza+Cover',
    rating: 4.2,
    reviewCount: 180,
    isOpen: true,
    openHours: '10:00 - 22:00',
    categories: ['Pizza', 'Pasta', 'Đồ Uống'],
    ticketsPerOrder: 1,
  },
];

// ============================================================
// MOCK MENU ITEMS
// ============================================================
export const MOCK_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-001',
    storeId: 'store-001',
    name: 'Gà Rán Giòn Cay',
    description: 'Gà rán giòn với sốt cay đặc biệt',
    price: 35000,
    imageUrl: 'https://via.placeholder.com/200x200?text=Ga+Ran',
    category: 'Gà Rán',
    isAvailable: true,
    tags: ['cay', 'giòn', 'hot'],
  },
  {
    id: 'item-002',
    storeId: 'store-001',
    name: 'Double Cheese Burger',
    description: 'Burger bò phô mai đôi',
    price: 85000,
    imageUrl: 'https://via.placeholder.com/200x200?text=Burger',
    category: 'Burger',
    isAvailable: true,
    tags: ['phô mai', 'bò', 'bestseller'],
  },
  {
    id: 'item-003',
    storeId: 'store-001',
    name: 'Caramel Macchiato',
    description: 'Cà phê caramel đá',
    price: 45000,
    imageUrl: 'https://via.placeholder.com/200x200?text=Coffee',
    category: 'Đồ Uống',
    isAvailable: true,
    tags: ['cà phê', 'ngọt'],
  },
  {
    id: 'item-004',
    storeId: 'store-002',
    name: 'Pizza Thập Cẩm Lớn',
    description: 'Pizza size lớn với nhiều topping',
    price: 249000,
    imageUrl: 'https://via.placeholder.com/200x200?text=Pizza',
    category: 'Pizza',
    isAvailable: true,
    tags: ['thập cẩm', 'lớn', 'chia sẻ'],
  },
  {
    id: 'item-005',
    storeId: 'store-002',
    name: 'Trà Hoa Quả Nhiệt Đới',
    description: 'Trà hoa quả tươi mát',
    price: 29000,
    imageUrl: 'https://via.placeholder.com/200x200?text=Tea',
    category: 'Đồ Uống',
    isAvailable: true,
    tags: ['trà', 'mát', 'hoa quả'],
  },
  {
    id: 'item-006',
    storeId: 'store-002',
    name: 'Pasta Carbonara',
    description: 'Mì ý sốt kem trứng',
    price: 89000,
    imageUrl: 'https://via.placeholder.com/200x200?text=Pasta',
    category: 'Pasta',
    isAvailable: false,
    tags: ['kem', 'trứng', 'ý'],
  },
];

// ============================================================
// MOCK ORDERS
// ============================================================
export const MOCK_ORDERS: Order[] = [
  {
    id: 'order-001',
    userId: 'user-001',
    storeId: 'store-001',
    storeName: 'KFC Nguyễn Huệ',
    items: [
      { menuItemId: 'item-001', name: 'Gà Rán Giòn Cay', price: 35000, quantity: 2 },
      { menuItemId: 'item-003', name: 'Caramel Macchiato', price: 45000, quantity: 1 },
    ],
    totalAmount: 115000,
    ticketsEarned: 2,
    status: 'delivered',
    createdAt: new Date('2024-05-20T10:00:00'),
    updatedAt: new Date('2024-05-20T10:45:00'),
    deliveryAddress: 'Toà nhà Bitexco, Quận 1',
  },
  {
    id: 'order-002',
    userId: 'user-001',
    storeId: 'store-002',
    storeName: 'Pizza Hut Lê Lợi',
    items: [
      { menuItemId: 'item-004', name: 'Pizza Thập Cẩm Lớn', price: 249000, quantity: 1 },
    ],
    totalAmount: 249000,
    ticketsEarned: 1,
    status: 'preparing',
    createdAt: new Date('2024-05-24T11:30:00'),
    updatedAt: new Date('2024-05-24T11:35:00'),
    deliveryAddress: 'Toà nhà Bitexco, Quận 1',
  },
  {
    id: 'order-003',
    userId: 'user-001',
    storeId: 'store-001',
    storeName: 'KFC Nguyễn Huệ',
    items: [
      { menuItemId: 'item-002', name: 'Double Cheese Burger', price: 85000, quantity: 1 },
    ],
    totalAmount: 85000,
    ticketsEarned: 1,
    status: 'cancelled',
    createdAt: new Date('2024-04-15T09:00:00'),
    updatedAt: new Date('2024-04-15T09:10:00'),
  },
  {
    id: 'order-004',
    userId: 'user-001',
    storeId: 'store-001',
    storeName: 'KFC Nguyễn Huệ',
    items: [
      { menuItemId: 'item-001', name: 'Gà Rán Giòn Cay', price: 35000, quantity: 2 },
    ],
    totalAmount: 70000,
    ticketsEarned: 2,
    status: 'confirmed',
    createdAt: new Date('2024-05-24T08:00:00'),
    updatedAt: new Date('2024-05-24T08:05:00'),
  },
  {
    id: 'order-005',
    userId: 'user-002',
    storeId: 'store-002',
    storeName: 'Pizza Hut Lê Lợi',
    items: [
      { menuItemId: 'item-004', name: 'Pizza Thập Cẩm Lớn', price: 249000, quantity: 2 },
      { menuItemId: 'item-005', name: 'Trà Hoa Quả Nhiệt Đới', price: 29000, quantity: 2 },
    ],
    totalAmount: 556000,
    ticketsEarned: 2,
    status: 'pending',
    createdAt: new Date('2024-05-24T12:00:00'),
    updatedAt: new Date('2024-05-24T12:00:00'),
  },
  {
    id: 'order-006',
    userId: 'user-003',
    storeId: 'store-001',
    storeName: 'KFC Nguyễn Huệ',
    items: [
      { menuItemId: 'item-003', name: 'Caramel Macchiato', price: 45000, quantity: 1 },
    ],
    totalAmount: 45000,
    ticketsEarned: 1,
    status: 'ready',
    createdAt: new Date('2024-05-23T15:00:00'),
    updatedAt: new Date('2024-05-23T15:20:00'),
  },
];

// ============================================================
// MOCK NOTIFICATIONS
// ============================================================
export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-001',
    userId: 'user-001',
    type: 'draw',
    title: '🎉 Bạn đã trúng!',
    body: 'Chúc mừng! Bạn đã giành được xe điện trị giá 18.000.000đ từ vòng quay may mắn.',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    actionUrl: '/draw-result/room-003',
  },
  {
    id: 'notif-002',
    userId: 'user-001',
    type: 'order',
    title: '✅ Đơn hàng đã xác nhận',
    body: 'Đơn hàng #order-004 tại KFC Nguyễn Huệ đã được xác nhận.',
    isRead: false,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    actionUrl: '/orders/order-004',
  },
  {
    id: 'notif-003',
    userId: 'user-001',
    type: 'ticket',
    title: '🎟 Bạn nhận 2 vé',
    body: 'Bạn vừa nhận được 2 vé từ đơn hàng #order-001.',
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    actionUrl: '/tickets',
  },
  {
    id: 'notif-004',
    userId: 'user-001',
    type: 'draw',
    title: '🔥 Phòng sắp quay',
    body: 'Phòng 12h - Bữa Trưa Vàng sẽ bắt đầu quay trong 10 phút nữa!',
    isRead: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    actionUrl: '/rooms/room-001',
  },
  {
    id: 'notif-005',
    userId: 'user-001',
    type: 'system',
    title: '📢 Menu mới đã sẵn sàng',
    body: 'Khám phá bộ sưu tập "Hương Vị Mùa Hè" với hơn 20 món mới.',
    isRead: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: 'notif-006',
    userId: 'user-001',
    type: 'promotion',
    title: '🎁 Ưu đãi đặc biệt',
    body: 'Mua 2 tặng 1 tại KFC Nguyễn Huệ hôm nay!',
    isRead: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'notif-007',
    userId: 'user-001',
    type: 'ticket',
    title: '⚠️ Vé sắp hết hạn',
    body: 'Bạn có 3 vé sẽ hết hạn trong 2 ngày tới. Hãy sử dụng ngay!',
    isRead: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    actionUrl: '/tickets',
  },
  {
    id: 'notif-008',
    userId: 'user-001',
    type: 'order',
    title: '🚀 Đơn hàng đã giao',
    body: 'Đơn hàng #order-001 đã được giao thành công. Chúc bạn ngon miệng!',
    isRead: true,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    actionUrl: '/orders/order-001',
  },
];

// ============================================================
// MOCK LEADERBOARD
// ============================================================
export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, userId: 'user-002', displayName: 'Minh Anh Lê', avatarUrl: 'https://i.pravatar.cc/150?img=2', totalWins: 3, totalTicketsUsed: 452 },
  { rank: 2, userId: 'lb-002', displayName: 'Hoàng Nam', avatarUrl: 'https://i.pravatar.cc/150?img=4', totalWins: 2, totalTicketsUsed: 398 },
  { rank: 3, userId: 'lb-003', displayName: 'Trần My', avatarUrl: 'https://i.pravatar.cc/150?img=5', totalWins: 2, totalTicketsUsed: 312 },
  { rank: 4, userId: 'user-001', displayName: 'Nguyễn Văn Lucky', avatarUrl: 'https://i.pravatar.cc/150?img=1', totalWins: 1, totalTicketsUsed: 120 },
  { rank: 5, userId: 'lb-005', displayName: 'Phạm Minh Đức', avatarUrl: 'https://i.pravatar.cc/150?img=6', totalWins: 1, totalTicketsUsed: 98 },
  { rank: 6, userId: 'lb-006', displayName: 'Lê Thị Hoa', avatarUrl: 'https://i.pravatar.cc/150?img=7', totalWins: 1, totalTicketsUsed: 87 },
  { rank: 7, userId: 'lb-007', displayName: 'Vũ Quang Huy', avatarUrl: 'https://i.pravatar.cc/150?img=8', totalWins: 0, totalTicketsUsed: 75 },
  { rank: 8, userId: 'lb-008', displayName: 'Đặng Thu Hà', avatarUrl: 'https://i.pravatar.cc/150?img=9', totalWins: 0, totalTicketsUsed: 62 },
  { rank: 9, userId: 'lb-009', displayName: 'Bùi Văn Tùng', avatarUrl: 'https://i.pravatar.cc/150?img=10', totalWins: 0, totalTicketsUsed: 45 },
  { rank: 10, userId: 'lb-010', displayName: 'Ngô Thị Lan', avatarUrl: 'https://i.pravatar.cc/150?img=11', totalWins: 0, totalTicketsUsed: 30 },
];
