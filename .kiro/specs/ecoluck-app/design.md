# Design Document: EcoLuck App Foundation

## Overview

EcoLuck là một Zalo Mini App kết hợp tính năng đặt hàng thực phẩm và vòng quay may mắn, cho phép người dùng mua vé, tham gia phòng quay, đặt món ăn từ các cửa hàng đối tác, và nhận thưởng. Foundation layer này thiết lập toàn bộ cơ sở hạ tầng dữ liệu, service, component dùng chung, và hệ thống design token để các tính năng cụ thể có thể xây dựng lên trên.

Tech stack: React 18 + TypeScript + Tailwind CSS v4 + Vite. Design system lấy cảm hứng từ Material Design 3, sử dụng màu sắc thương hiệu EcoLuck (đỏ #ba0014 / vàng #ffd709), font Plus Jakarta Sans (headline) và Be Vietnam Pro (body).

## Architecture

```mermaid
graph TD
    subgraph Pages
        Home[Trang chủ]
        Chat[Chat]
        News[Tin tức]
        Spin[Vòng quay]
        Profile[Cá nhân]
    end

    subgraph Components
        Layout[Layout: TopAppBar + BottomNavBar]
        Common[Common: Cards, Badges, Buttons]
        Icons[SVG Icons]
    end

    subgraph Services
        US[userService]
        TS[ticketService]
        OS[orderService]
        DS[drawRoomService]
        SS[storeService]
        NS[notificationService]
    end

    subgraph Data
        MD[mockData]
        Types[TypeScript Types]
    end

    subgraph Utils
        Helpers[Helper Functions]
        Theme[Color/Theme Tokens]
    end

    Pages --> Layout
    Pages --> Common
    Pages --> Services
    Services --> Data
    Common --> Icons
    Common --> Utils
```

## Sequence Diagrams

### Luồng mua vé và tham gia phòng quay

```mermaid
sequenceDiagram
    participant U as User
    participant OS as orderService
    participant TS as ticketService
    participant DS as drawRoomService
    participant NS as notificationService

    U->>OS: placeOrder(items, storeId)
    OS-->>U: Order (status: pending)
    OS->>TS: issueTickets(orderId, quantity)
    TS-->>U: Ticket[] (status: available)
    U->>DS: joinRoom(roomId, ticketIds)
    DS-->>U: DrawRoom (updated participants)
    DS->>NS: notifyRoomUpdate(roomId)
    NS-->>U: Notification (room sắp đầy)
    DS->>DS: triggerDraw() khi đủ vé
    DS->>NS: notifyDrawResult(winners)
    NS-->>U: Notification (kết quả quay)
```

### Luồng xem thông báo và cập nhật trạng thái

```mermaid
sequenceDiagram
    participant U as User
    participant NS as notificationService
    participant TS as ticketService
    participant OS as orderService

    U->>NS: getNotifications(userId)
    NS-->>U: Notification[]
    U->>NS: markAsRead(notificationId)
    NS-->>U: Notification (read: true)
    U->>TS: getTicketLedger(userId)
    TS-->>U: TicketLedgerEntry[]
    U->>OS: getOrderHistory(userId)
    OS-->>U: Order[]
```

## TypeScript Types

### Core Domain Types

```typescript
// types/index.ts

export type TicketStatus = 'available' | 'locked' | 'used' | 'expired' | 'won' | 'lost';
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
export type RoomStatus = 'waiting' | 'filling' | 'full' | 'drawing' | 'completed' | 'cancelled';
export type NotificationType = 'ticket' | 'order' | 'draw' | 'system' | 'promotion';

export interface User {
  id: string;
  zaloId: string;
  displayName: string;
  phone: string;           // masked khi hiển thị
  avatarUrl: string;
  ticketBalance: number;
  totalOrders: number;
  totalWins: number;
  joinedAt: Date;
}

export interface Ticket {
  id: string;
  code: string;            // e.g. "A8F3K2"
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
  ticketsPerOrder: number;   // số vé nhận được khi đặt hàng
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

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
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
```

## Mock Data

```typescript
// data/mockData.ts — cấu trúc dữ liệu giả lập đầy đủ

// 3 users mẫu
const MOCK_USERS: User[] = [...]

// 10 tickets với các trạng thái khác nhau
const MOCK_TICKETS: Ticket[] = [...]

// 3 draw rooms: 1 đang chờ, 1 đang filling, 1 đã hoàn thành
const MOCK_DRAW_ROOMS: DrawRoom[] = [...]

// 2 stores với menu items
const MOCK_STORES: Store[] = [...]
const MOCK_MENU_ITEMS: MenuItem[] = [...]

// 5 orders với các trạng thái khác nhau
const MOCK_ORDERS: Order[] = [...]

// 8 notifications
const MOCK_NOTIFICATIONS: Notification[] = [...]

// Top 10 leaderboard
const MOCK_LEADERBOARD: LeaderboardEntry[] = [...]

// Ticket ledger entries
const MOCK_TICKET_LEDGER: TicketLedgerEntry[] = [...]
```

## Services

### ticketService

```typescript
// services/ticketService.ts
interface TicketService {
  getTickets(userId: string): Promise<Ticket[]>;
  getTicketById(ticketId: string): Promise<Ticket | null>;
  getTicketLedger(userId: string): Promise<TicketLedgerEntry[]>;
  issueTickets(userId: string, orderId: string, quantity: number): Promise<Ticket[]>;
  lockTicket(ticketId: string, roomId: string): Promise<Ticket>;
  getAvailableTickets(userId: string): Promise<Ticket[]>;
  getTicketBalance(userId: string): Promise<number>;
}
```

**Preconditions:**
- `userId` tồn tại trong hệ thống
- `quantity` > 0 khi issueTickets
- Ticket phải có status `available` trước khi lock

**Postconditions:**
- issueTickets: trả về mảng Ticket mới với status `available`
- lockTicket: ticket.status = `locked`, ticket.roomId = roomId
- getTicketBalance: trả về số nguyên không âm

### orderService

```typescript
// services/orderService.ts
interface OrderService {
  getOrders(userId: string): Promise<Order[]>;
  getOrderById(orderId: string): Promise<Order | null>;
  placeOrder(userId: string, storeId: string, items: CartItem[], note?: string): Promise<Order>;
  updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order>;
  cancelOrder(orderId: string): Promise<Order>;
  getOrdersByStatus(userId: string, status: OrderStatus): Promise<Order[]>;
}
```

**Preconditions:**
- `items` không rỗng khi placeOrder
- Order phải ở trạng thái `pending` hoặc `confirmed` để cancel

**Postconditions:**
- placeOrder: tạo Order mới, tự động issue tickets tương ứng
- cancelOrder: order.status = `cancelled`, hoàn trả tickets nếu đã issue

### drawRoomService

```typescript
// services/drawRoomService.ts
interface DrawRoomService {
  getRooms(): Promise<DrawRoom[]>;
  getRoomById(roomId: string): Promise<DrawRoom | null>;
  getRoomsByStatus(status: RoomStatus): Promise<DrawRoom[]>;
  joinRoom(roomId: string, userId: string, ticketIds: string[]): Promise<DrawRoom>;
  getDrawResult(roomId: string): Promise<DrawResult | null>;
  getLeaderboard(): Promise<LeaderboardEntry[]>;
}
```

**Preconditions:**
- Room phải có status `waiting` hoặc `filling` để join
- ticketIds phải là tickets của userId với status `available`
- currentTickets + ticketIds.length <= maxTickets

**Postconditions:**
- joinRoom: cập nhật currentTickets, thêm participant, lock tickets
- Khi currentTickets === maxTickets: room.status = `full`, trigger draw

### storeService

```typescript
// services/storeService.ts
interface StoreService {
  getStores(): Promise<Store[]>;
  getStoreById(storeId: string): Promise<Store | null>;
  getMenuItems(storeId: string): Promise<MenuItem[]>;
  getMenuItemById(itemId: string): Promise<MenuItem | null>;
  getMenuByCategory(storeId: string, category: string): Promise<MenuItem[]>;
  searchStores(query: string): Promise<Store[]>;
}
```

### notificationService

```typescript
// services/notificationService.ts
interface NotificationService {
  getNotifications(userId: string): Promise<Notification[]>;
  getUnreadCount(userId: string): Promise<number>;
  markAsRead(notificationId: string): Promise<Notification>;
  markAllAsRead(userId: string): Promise<void>;
  createNotification(data: Omit<Notification, 'id' | 'createdAt' | 'isRead'>): Promise<Notification>;
}
```

### userService

```typescript
// services/userService.ts
interface UserService {
  getCurrentUser(): Promise<User | null>;
  getUserById(userId: string): Promise<User | null>;
  updateProfile(userId: string, data: Partial<Pick<User, 'displayName' | 'avatarUrl'>>): Promise<User>;
  getUserStats(userId: string): Promise<{ totalOrders: number; totalWins: number; ticketBalance: number }>;
}
```

## Components và Interfaces

### Layout Components

#### TopAppBar

```typescript
interface TopAppBarProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  actions?: React.ReactNode;
  transparent?: boolean;
}
```

**Responsibilities:**
- Hiển thị tiêu đề trang
- Nút back khi `showBack = true`
- Slot cho action buttons (notification icon, v.v.)
- Sticky positioning, z-index cao

#### BottomNavBar

```typescript
interface BottomNavBarProps {
  activeTab: 'home' | 'chat' | 'news' | 'spin' | 'profile';
  onTabChange: (tab: string) => void;
  notificationCount?: number;
}
```

**Tabs:** Trang chủ (Home), Chat, Tin tức (Newspaper), Vòng quay (Casino), Cá nhân (Person)

**Responsibilities:**
- Fixed bottom navigation
- Active state với màu primary (#ba0014)
- Badge số thông báo trên tab Cá nhân hoặc Tin tức

### Common Components

#### TicketCard

```typescript
interface TicketCardProps {
  ticket: Ticket;
  showActions?: boolean;
  onLock?: (ticketId: string) => void;
  compact?: boolean;
}
```

**Visual:** Card với notch effect hai bên (hình dạng vé), hiển thị code, status badge, thời hạn.

#### RoomCard

```typescript
interface RoomCardProps {
  room: DrawRoom;
  onJoin?: (roomId: string) => void;
  showParticipants?: boolean;
}
```

**Visual:** Card với progress bar điền vé, prize info, participant avatars.

#### ProgressBar

```typescript
interface ProgressBarProps {
  value: number;          // 0-100
  max?: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'primary' | 'secondary' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}
```

#### StatusBadge

```typescript
interface StatusBadgeProps {
  status: TicketStatus | OrderStatus | RoomStatus;
  type: 'ticket' | 'order' | 'room';
  size?: 'sm' | 'md';
}
```

**Color mapping:**
- available/confirmed/filling → green
- locked/pending/waiting → yellow
- used/delivered/completed → blue
- expired/cancelled → gray
- won → gold
- lost/drawing → red

#### TicketCountDisplay

```typescript
interface TicketCountDisplayProps {
  count: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;   // số đếm animation khi thay đổi
}
```

#### NotificationItem

```typescript
interface NotificationItemProps {
  notification: Notification;
  onRead?: (id: string) => void;
  onClick?: (notification: Notification) => void;
}
```

### Buttons

```typescript
interface ButtonBaseProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

// PrimaryButton: bg-primary text-white
// SecondaryButton: bg-secondary-container text-secondary
// OutlineButton: border-primary text-primary bg-transparent

interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  badge?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'filled' | 'ghost';
}

interface FloatingCartButtonProps {
  itemCount: number;
  totalAmount: number;
  onClick: () => void;
}
```

## SVG Icons

```typescript
// components/icons/index.tsx
// Mỗi icon là React component với props: size, color, className

export interface IconProps {
  size?: number;        // default: 24
  color?: string;       // default: 'currentColor'
  className?: string;
}

// Icons được export:
export const TicketIcon: React.FC<IconProps>
export const CasinoIcon: React.FC<IconProps>
export const RestaurantIcon: React.FC<IconProps>
export const NotificationIcon: React.FC<IconProps>
export const PersonIcon: React.FC<IconProps>
export const HomeIcon: React.FC<IconProps>
export const ChatIcon: React.FC<IconProps>
export const NewspaperIcon: React.FC<IconProps>
export const CheckCircleIcon: React.FC<IconProps>
export const WarningIcon: React.FC<IconProps>
export const QRCodeIcon: React.FC<IconProps>
export const ShareIcon: React.FC<IconProps>
export const DownloadIcon: React.FC<IconProps>
export const ArrowBackIcon: React.FC<IconProps>
export const ChevronRightIcon: React.FC<IconProps>
export const AddIcon: React.FC<IconProps>
export const RemoveIcon: React.FC<IconProps>
export const StarIcon: React.FC<IconProps>
export const TrophyIcon: React.FC<IconProps>
```

## Helper Functions

```typescript
// utils/helpers.ts

// Định dạng tiền tệ VND
// formatCurrency(85000) → "85.000đ"
// formatCurrency(1200000) → "1.200.000đ"
function formatCurrency(amount: number): string

// Định dạng ngày
// formatDate(new Date('2024-05-24')) → "24/05/2024"
function formatDate(date: Date | string): string

// Thời gian tương đối
// formatRelativeTime(2 phút trước) → "2 phút trước"
// formatRelativeTime(1 giờ trước) → "1 giờ trước"
// formatRelativeTime(hôm qua) → "Hôm qua"
function formatRelativeTime(date: Date | string): string

// Ẩn số điện thoại
// maskPhone("0901234567") → "***4567"
// maskPhone("0901234567", 4) → "***4567"
function maskPhone(phone: string, visibleDigits?: number): string

// Tạo mã vé ngẫu nhiên 6 ký tự
// generateTicketCode() → "A8F3K2"
function generateTicketCode(): string

// Tính tỷ lệ thắng
// calculateWinRate(2, 84) → "2.4%"
function calculateWinRate(userTickets: number, totalTickets: number): string

// Label trạng thái vé
// getTicketStatusLabel('available') → "Có sẵn"
// getTicketStatusLabel('locked') → "Đã khóa"
// getTicketStatusLabel('used') → "Đã dùng"
// getTicketStatusLabel('expired') → "Hết hạn"
// getTicketStatusLabel('won') → "Đã thắng"
// getTicketStatusLabel('lost') → "Không thắng"
function getTicketStatusLabel(status: TicketStatus): string

// Label trạng thái đơn hàng
// getOrderStatusLabel('pending') → "Chờ xác nhận"
// getOrderStatusLabel('confirmed') → "Đã xác nhận"
// getOrderStatusLabel('preparing') → "Đang chuẩn bị"
// getOrderStatusLabel('ready') → "Sẵn sàng"
// getOrderStatusLabel('delivered') → "Đã giao"
// getOrderStatusLabel('cancelled') → "Đã hủy"
function getOrderStatusLabel(status: OrderStatus): string

// Label trạng thái phòng quay
// getRoomStatusLabel('waiting') → "Chờ đủ vé"
// getRoomStatusLabel('filling') → "Đang điền vé"
// getRoomStatusLabel('full') → "Đã đầy"
// getRoomStatusLabel('drawing') → "Đang quay"
// getRoomStatusLabel('completed') → "Đã hoàn thành"
// getRoomStatusLabel('cancelled') → "Đã hủy"
function getRoomStatusLabel(status: RoomStatus): string
```

## Color/Theme Tokens

```typescript
// tailwind.config.ts — extend colors
const ecoluckTheme = {
  colors: {
    primary: {
      DEFAULT: '#ba0014',
      light: '#ff5449',
      dark: '#8c0010',
      container: '#ffdad6',
      'on-container': '#410002',
    },
    secondary: {
      DEFAULT: '#6c5a00',
      light: '#9c8200',
      dark: '#4a3e00',
      container: '#ffd709',
      'on-container': '#221b00',
    },
    surface: {
      DEFAULT: '#fff8f7',
      variant: '#f5dddb',
      dim: '#e8d6d4',
    },
    outline: {
      DEFAULT: '#857370',
      variant: '#d8c2bf',
    },
    success: '#2e7d32',
    warning: '#f57c00',
    error: '#ba0014',
  },
  fontFamily: {
    headline: ['"Plus Jakarta Sans"', 'sans-serif'],
    body: ['"Be Vietnam Pro"', 'sans-serif'],
  },
}
```

## Cấu trúc thư mục

```
src/
  types/
    index.ts              # Tất cả TypeScript interfaces/types
  data/
    mockData.ts           # Mock data đầy đủ cho tất cả entities
  services/
    ticketService.ts
    orderService.ts
    drawRoomService.ts
    storeService.ts
    notificationService.ts
    userService.ts
    index.ts              # Re-export tất cả services
  components/
    layout/
      TopAppBar.tsx
      BottomNavBar.tsx
    common/
      TicketCard.tsx
      RoomCard.tsx
      ProgressBar.tsx
      StatusBadge.tsx
      TicketCountDisplay.tsx
      NotificationItem.tsx
    buttons/
      PrimaryButton.tsx
      SecondaryButton.tsx
      OutlineButton.tsx
      IconButton.tsx
      FloatingCartButton.tsx
    icons/
      index.tsx           # Tất cả SVG icon components
  utils/
    helpers.ts            # Tất cả helper functions
  hooks/
    useTickets.ts         # Custom hook cho ticket state
    useCart.ts            # Custom hook cho cart state
    useNotifications.ts   # Custom hook cho notifications
```

## Error Handling

### Lỗi Service

**Condition**: Mock service trả về null hoặc empty array
**Response**: Component hiển thị empty state với message phù hợp
**Recovery**: Retry button hoặc navigate về trang chủ

### Lỗi Validation

**Condition**: Dữ liệu đầu vào không hợp lệ (số lượng âm, ticket không tồn tại)
**Response**: Throw Error với message tiếng Việt rõ ràng
**Recovery**: UI hiển thị error toast/snackbar

### Lỗi Join Room

**Condition**: Room đã đầy hoặc ticket đã bị lock
**Response**: Service throw `RoomFullError` hoặc `TicketLockedError`
**Recovery**: Thông báo user và refresh danh sách phòng

## Testing Strategy

### Unit Testing

Mỗi helper function cần test case:
- `formatCurrency`: số 0, số nhỏ, số lớn, số âm
- `maskPhone`: số 10 chữ số, số ngắn hơn, chuỗi rỗng
- `calculateWinRate`: 0 vé, 100% vé, số thập phân
- `generateTicketCode`: độ dài 6, chỉ chứa alphanumeric

### Property-Based Testing

**Property Test Library**: fast-check

```typescript
// Ví dụ property test cho formatCurrency
fc.assert(fc.property(
  fc.integer({ min: 0, max: 1_000_000_000 }),
  (amount) => {
    const result = formatCurrency(amount);
    return result.endsWith('đ') && result.length > 1;
  }
));

// Ví dụ property test cho calculateWinRate
fc.assert(fc.property(
  fc.integer({ min: 0, max: 1000 }),
  fc.integer({ min: 1, max: 1000 }),
  (userTickets, totalTickets) => {
    if (userTickets > totalTickets) return true; // skip invalid
    const result = calculateWinRate(userTickets, totalTickets);
    return result.endsWith('%');
  }
));
```

### Integration Testing

- Service + mockData: verify mỗi service method trả về đúng shape
- Component + service: verify component render đúng với data từ service

## Performance Considerations

- Mock services dùng `Promise.resolve()` với delay nhỏ (50-100ms) để simulate network
- Icon components dùng `React.memo` để tránh re-render không cần thiết
- BottomNavBar và TopAppBar không re-render khi page content thay đổi (tách state)
- Mock data được import tĩnh, không fetch runtime

## Security Considerations

- `maskPhone` luôn được áp dụng khi hiển thị số điện thoại ra UI
- Ticket codes không chứa thông tin nhạy cảm (chỉ là random alphanumeric)
- Mock data không chứa thông tin PII thực

## Dependencies

- `react` ^18.3.1 — UI framework
- `react-dom` ^18.3.1 — DOM rendering
- `react-router-dom` ^7.9.4 — Navigation
- `tailwindcss` ^4.1.16 — Styling
- `typescript` ~5.9.3 — Type safety
- `lucide-react` ^0.548.0 — Có thể dùng bổ sung cho một số icons
- `vite` — Build tool

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Ticket ownership invariant

*For any* userId, all tickets returned by `getTickets(userId)` should have `ticket.userId === userId`

**Validates: Requirements 3.1**

### Property 2: Available tickets filter

*For any* userId, all tickets returned by `getAvailableTickets(userId)` should have `status === 'available'`

**Validates: Requirements 3.2**

### Property 3: Issue tickets produces available tickets

*For any* valid userId, orderId, and quantity > 0, all tickets returned by `issueTickets` should have `status === 'available'` and `userId` matching the input

**Validates: Requirements 3.3**

### Property 4: Lock ticket round-trip

*For any* ticket with `status === 'available'`, calling `lockTicket(ticketId, roomId)` should produce a ticket where `status === 'locked'` and `roomId` matches the input

**Validates: Requirements 3.4**

### Property 5: Ticket balance non-negative

*For any* userId, `getTicketBalance(userId)` should return a value >= 0

**Validates: Requirements 3.6**

### Property 6: Place order creates correct total

*For any* valid order placement with non-empty items, the resulting order's `totalAmount` should equal the sum of `(item.price * item.quantity)` for all items

**Validates: Requirements 4.1**

### Property 7: Cancel order state transition

*For any* order with status `pending` or `confirmed`, calling `cancelOrder` should produce an order with `status === 'cancelled'`

**Validates: Requirements 4.4**

### Property 8: Join room updates ticket count

*For any* valid joinRoom call with N ticketIds, the room's `currentTickets` should increase by N

**Validates: Requirements 5.3**

### Property 9: Room full trigger

*For any* room where `currentTickets + ticketIds.length === maxTickets`, after `joinRoom` the room's `status` should be `'full'`

**Validates: Requirements 5.6**

### Property 10: Unread count consistency

*For any* userId, `getUnreadCount(userId)` should equal the count of notifications returned by `getNotifications(userId)` where `isRead === false`

**Validates: Requirements 7.2**

### Property 11: Mark as read round-trip

*For any* notification, calling `markAsRead(notificationId)` should return a notification with `isRead === true`

**Validates: Requirements 7.3**

### Property 12: formatCurrency suffix

*For any* non-negative integer, `formatCurrency(amount)` should return a string ending with `'đ'`

**Validates: Requirements 9.1**

### Property 13: maskPhone visibility

*For any* phone string of length >= visibleDigits, `maskPhone(phone, visibleDigits)` should return a string where the last `visibleDigits` characters match the original phone's last `visibleDigits` characters

**Validates: Requirements 9.4**

### Property 14: generateTicketCode format

*For any* call to `generateTicketCode()`, the result should be exactly 6 characters and match the regex `/^[A-Z0-9]{6}$/`

**Validates: Requirements 9.5**

### Property 15: calculateWinRate percentage suffix

*For any* valid inputs where `totalTickets > 0` and `0 <= userTickets <= totalTickets`, `calculateWinRate` should return a string ending with `'%'`

**Validates: Requirements 9.6**

### Property 16: ProgressBar value clamping

*For any* value outside [0, max], `ProgressBar` should render as if value were clamped to [0, max]

**Validates: Requirements 11.4**

### Property 17: Cart addItem idempotence of quantity

*For any* cart state and menuItem already in cart, calling `addItem(menuItem)` should increase the item's quantity by 1 without adding a duplicate entry

**Validates: Requirements 14.3**

### Property 18: Cart removeItem quantity decrement

*For any* cart item with quantity > 1, calling `removeItem(menuItemId)` should decrease quantity by 1; for quantity === 1, the item should be removed from cart

**Validates: Requirements 14.4**
