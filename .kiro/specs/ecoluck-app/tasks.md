# Kế hoạch triển khai: EcoLuck App Foundation

## Tổng quan

Xây dựng toàn bộ foundation layer cho EcoLuck Zalo Mini App theo thứ tự từ dưới lên: types → mock data → helpers → icons → services → layout components → common components → buttons → custom hooks. Mỗi bước đều tích hợp vào codebase hiện có, không để code "treo" chưa kết nối.

Tech stack: React 18 + TypeScript + Tailwind CSS v4 + Vite.

## Tasks

- [x] 1. Định nghĩa TypeScript domain types
  - Tạo file `src/types/index.ts` với tất cả union types và interfaces theo thiết kế
  - Export: `TicketStatus`, `OrderStatus`, `RoomStatus`, `NotificationType`
  - Export interfaces: `User`, `Ticket`, `TicketLedgerEntry`, `DrawRoom`, `RoomParticipant`, `DrawResult`, `Store`, `MenuItem`, `CartItem`, `Order`, `OrderItem`, `Notification`, `LeaderboardEntry`
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [x] 2. Tạo mock data đầy đủ
  - [x] 2.1 Thay thế `src/data/mockData.ts` với mock data mới tuân thủ TypeScript interfaces
    - `MOCK_USERS` (≥3), `MOCK_TICKETS` (≥10, đủ các TicketStatus), `MOCK_DRAW_ROOMS` (3 phòng: waiting/filling/completed)
    - `MOCK_STORES` (≥2), `MOCK_MENU_ITEMS`, `MOCK_ORDERS` (≥5, đủ OrderStatus), `MOCK_NOTIFICATIONS` (≥8)
    - `MOCK_LEADERBOARD` (≥10 entries), `MOCK_TICKET_LEDGER`
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9_

- [x] 3. Triển khai helper functions
  - [x] 3.1 Tạo `src/utils/helpers.ts` với tất cả helper functions
    - `formatCurrency`, `formatDate`, `formatRelativeTime`, `maskPhone`, `generateTicketCode`
    - `calculateWinRate`, `getTicketStatusLabel`, `getOrderStatusLabel`, `getRoomStatusLabel`
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8, 9.9_

  - [ ]* 3.2 Viết property test cho `formatCurrency` (Property 12)
    - **Property 12: formatCurrency suffix**
    - **Validates: Requirements 9.1**

  - [ ]* 3.3 Viết property test cho `maskPhone` (Property 13)
    - **Property 13: maskPhone visibility**
    - **Validates: Requirements 9.4**

  - [ ]* 3.4 Viết property test cho `generateTicketCode` (Property 14)
    - **Property 14: generateTicketCode format**
    - **Validates: Requirements 9.5**

  - [ ]* 3.5 Viết property test cho `calculateWinRate` (Property 15)
    - **Property 15: calculateWinRate percentage suffix**
    - **Validates: Requirements 9.6**

- [x] 4. Tạo SVG icon components
  - Tạo `src/components/icons/index.tsx` với 19 icon components
  - Mỗi icon nhận props `{ size?: number, color?: string, className?: string }` với default `size=24`, `color='currentColor'`
  - Export: `TicketIcon`, `CasinoIcon`, `RestaurantIcon`, `NotificationIcon`, `PersonIcon`, `HomeIcon`, `ChatIcon`, `NewspaperIcon`, `CheckCircleIcon`, `WarningIcon`, `QRCodeIcon`, `ShareIcon`, `DownloadIcon`, `ArrowBackIcon`, `ChevronRightIcon`, `AddIcon`, `RemoveIcon`, `StarIcon`, `TrophyIcon`
  - Dùng `React.memo` cho tất cả icon components
  - _Requirements: 13.1, 13.2, 13.3, 13.4_

- [x] 5. Triển khai ticketService
  - [x] 5.1 Tạo `src/services/ticketService.ts`
    - Implement: `getTickets`, `getTicketById`, `getAvailableTickets`, `issueTickets`, `lockTicket`, `getTicketBalance`, `getTicketLedger`
    - Dùng mock data, simulate delay 50-100ms với `Promise.resolve`
    - Throw Error tiếng Việt khi lock ticket không ở trạng thái `available`
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 15.1, 15.3_

  - [ ]* 5.2 Viết property test cho ticket ownership invariant (Property 1)
    - **Property 1: Ticket ownership invariant**
    - **Validates: Requirements 3.1**

  - [ ]* 5.3 Viết property test cho available tickets filter (Property 2)
    - **Property 2: Available tickets filter**
    - **Validates: Requirements 3.2**

  - [ ]* 5.4 Viết property test cho issue tickets (Property 3)
    - **Property 3: Issue tickets produces available tickets**
    - **Validates: Requirements 3.3**

  - [ ]* 5.5 Viết property test cho lock ticket round-trip (Property 4)
    - **Property 4: Lock ticket round-trip**
    - **Validates: Requirements 3.4**

  - [ ]* 5.6 Viết property test cho ticket balance non-negative (Property 5)
    - **Property 5: Ticket balance non-negative**
    - **Validates: Requirements 3.6**

- [x] 6. Triển khai orderService
  - [x] 6.1 Tạo `src/services/orderService.ts`
    - Implement: `getOrders`, `getOrderById`, `placeOrder`, `updateOrderStatus`, `cancelOrder`, `getOrdersByStatus`
    - `placeOrder` tính `totalAmount` từ items và tự động gọi `ticketService.issueTickets` với `store.ticketsPerOrder`
    - Throw Error tiếng Việt khi items rỗng hoặc cancel order không hợp lệ
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 15.1_

  - [ ]* 6.2 Viết property test cho place order total (Property 6)
    - **Property 6: Place order creates correct total**
    - **Validates: Requirements 4.1**

  - [ ]* 6.3 Viết property test cho cancel order state transition (Property 7)
    - **Property 7: Cancel order state transition**
    - **Validates: Requirements 4.4**

- [x] 7. Triển khai drawRoomService
  - [x] 7.1 Tạo `src/services/drawRoomService.ts`
    - Implement: `getRooms`, `getRoomById`, `getRoomsByStatus`, `joinRoom`, `getDrawResult`, `getLeaderboard`
    - `joinRoom` tăng `currentTickets`, thêm participant, lock tickets qua `ticketService.lockTicket`
    - Khi `currentTickets === maxTickets` sau join: cập nhật `room.status = 'full'`
    - Throw Error "Phòng đã đầy" và "Phòng không ở trạng thái cho phép tham gia"
    - `getLeaderboard` sắp xếp theo `totalWins` giảm dần
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 15.1, 15.2_

  - [ ]* 7.2 Viết property test cho join room ticket count (Property 8)
    - **Property 8: Join room updates ticket count**
    - **Validates: Requirements 5.3**

  - [ ]* 7.3 Viết property test cho room full trigger (Property 9)
    - **Property 9: Room full trigger**
    - **Validates: Requirements 5.6**

- [x] 8. Triển khai notificationService
  - [x] 8.1 Tạo `src/services/notificationService.ts`
    - Implement: `getNotifications`, `getUnreadCount`, `markAsRead`, `markAllAsRead`, `createNotification`
    - `getNotifications` sắp xếp theo `createdAt` giảm dần
    - `createNotification` tự sinh `id`, set `createdAt = new Date()`, `isRead = false`
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [ ]* 8.2 Viết property test cho unread count consistency (Property 10)
    - **Property 10: Unread count consistency**
    - **Validates: Requirements 7.2**

  - [ ]* 8.3 Viết property test cho mark as read round-trip (Property 11)
    - **Property 11: Mark as read round-trip**
    - **Validates: Requirements 7.3**

- [x] 9. Triển khai storeService và userService
  - [x] 9.1 Tạo `src/services/storeService.ts`
    - Implement: `getStores`, `getStoreById`, `getMenuItems`, `getMenuItemById`, `getMenuByCategory`, `searchStores`
    - `searchStores` tìm kiếm case-insensitive trên `name` và `categories`
    - `getStoreById` trả về `null` nếu không tìm thấy
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5_

  - [x] 9.2 Tạo `src/services/userService.ts`
    - Implement: `getCurrentUser`, `getUserById`, `updateProfile`, `getUserStats`
    - `updateProfile` chỉ cập nhật `displayName` và/hoặc `avatarUrl`
    - `getUserById` trả về `null` nếu không tìm thấy
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [x] 9.3 Tạo `src/services/index.ts` re-export tất cả services
    - Re-export: `ticketService`, `orderService`, `drawRoomService`, `storeService`, `notificationService`, `userService`

- [x] 10. Checkpoint — Đảm bảo tất cả services hoạt động đúng
  - Đảm bảo tất cả tests pass, hỏi người dùng nếu có thắc mắc.

- [x] 11. Triển khai layout components
  - [x] 11.1 Tạo `src/components/layout/TopAppBar.tsx`
    - Props: `{ title, showBack?, onBack?, actions?, transparent? }`
    - Hiển thị nút back khi `showBack = true`, gọi `onBack` khi nhấn
    - Sticky positioning với z-index cao
    - _Requirements: 10.1, 10.2_

  - [x] 11.2 Tạo `src/components/layout/BottomNavBar.tsx`
    - Props: `{ activeTab, onTabChange, notificationCount? }`
    - 5 tabs: Trang chủ (HomeIcon), Chat (ChatIcon), Tin tức (NewspaperIcon), Vòng quay (CasinoIcon), Cá nhân (PersonIcon)
    - Active tab highlight màu primary `#ba0014`
    - Badge số khi `notificationCount > 0`
    - Fixed bottom positioning
    - _Requirements: 10.3, 10.4, 10.5, 10.6_

- [x] 12. Triển khai common components
  - [x] 12.1 Tạo `src/components/common/StatusBadge.tsx`
    - Props: `{ status, type, size? }`
    - Color mapping: available/confirmed/filling→green, locked/pending/waiting→yellow, used/delivered/completed→blue, expired/cancelled→gray, won→gold, lost/drawing→red
    - _Requirements: 11.5_

  - [x] 12.2 Tạo `src/components/common/ProgressBar.tsx`
    - Props: `{ value, max?, label?, showPercentage?, color?, size?, animated? }`
    - Clamp `value` về khoảng `[0, max]` trước khi tính tỷ lệ
    - _Requirements: 11.3, 11.4_

  - [ ]* 12.3 Viết property test cho ProgressBar value clamping (Property 16)
    - **Property 16: ProgressBar value clamping**
    - **Validates: Requirements 11.4**

  - [x] 12.4 Tạo `src/components/common/TicketCard.tsx`
    - Props: `{ ticket, showActions?, onLock?, compact? }`
    - Hiển thị ticket code, `StatusBadge`, thời hạn vé (dùng `formatDate`)
    - _Requirements: 11.1_

  - [x] 12.5 Tạo `src/components/common/RoomCard.tsx`
    - Props: `{ room, onJoin?, showParticipants? }`
    - Hiển thị `ProgressBar` điền vé, thông tin giải thưởng (dùng `formatCurrency`), số participants
    - _Requirements: 11.2_

  - [x] 12.6 Tạo `src/components/common/TicketCountDisplay.tsx`
    - Props: `{ count, label?, size?, animated? }`
    - _Requirements: 11.1_

  - [x] 12.7 Tạo `src/components/common/NotificationItem.tsx`
    - Props: `{ notification, onRead?, onClick? }`
    - Visual indicator phân biệt notification chưa đọc / đã đọc
    - Gọi `onClick(notification)` khi click
    - Dùng `formatRelativeTime` cho timestamp
    - _Requirements: 11.6, 11.7_

- [-] 13. Triển khai button components
  - [x] 13.1 Tạo `src/components/buttons/PrimaryButton.tsx`, `SecondaryButton.tsx`, `OutlineButton.tsx`
    - Base props: `{ children, onClick?, disabled?, loading?, fullWidth?, size? }`
    - `PrimaryButton`: bg `#ba0014`, text trắng
    - `SecondaryButton`: bg secondary-container, text secondary
    - `OutlineButton`: border primary, text primary, bg transparent
    - Khi `disabled` hoặc `loading`: ngăn gọi `onClick`, hiển thị visual state tương ứng
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

  - [x] 13.2 Tạo `src/components/buttons/IconButton.tsx`
    - Props: `{ icon, onClick?, disabled?, badge?, size?, variant? }`
    - Hiển thị badge số khi `badge > 0`
    - _Requirements: 12.7_

  - [x] 13.3 Tạo `src/components/buttons/FloatingCartButton.tsx`
    - Props: `{ itemCount, totalAmount, onClick }`
    - Hiển thị `itemCount` và `formatCurrency(totalAmount)` khi `itemCount > 0`
    - _Requirements: 12.6_

- [x] 14. Triển khai custom hooks
  - [x] 14.1 Tạo `src/hooks/useTickets.ts`
    - Trả về: `{ tickets, loading, refresh }`
    - Gọi `ticketService.getTickets(userId)` khi mount và khi `refresh` được gọi
    - _Requirements: 14.1_

  - [x] 14.2 Tạo `src/hooks/useCart.ts`
    - Trả về: `{ items, totalCount, totalAmount, addItem, removeItem, clearCart }`
    - `addItem`: tăng quantity nếu item đã có, thêm mới nếu chưa có
    - `removeItem`: giảm quantity; xóa item nếu quantity về 0
    - _Requirements: 14.2, 14.3, 14.4_

  - [ ]* 14.3 Viết property test cho cart addItem idempotence (Property 17)
    - **Property 17: Cart addItem idempotence of quantity**
    - **Validates: Requirements 14.3**

  - [ ]* 14.4 Viết property test cho cart removeItem decrement (Property 18)
    - **Property 18: Cart removeItem quantity decrement**
    - **Validates: Requirements 14.4**

  - [x] 14.5 Tạo `src/hooks/useNotifications.ts`
    - Trả về: `{ notifications, unreadCount, markAsRead }`
    - `markAsRead(id)`: cập nhật state local ngay lập tức và gọi `notificationService.markAsRead`
    - _Requirements: 14.5, 14.6_

- [x] 15. Checkpoint cuối — Đảm bảo tất cả tests pass
  - Đảm bảo tất cả tests pass, hỏi người dùng nếu có thắc mắc.

## Ghi chú

- Tasks đánh dấu `*` là tùy chọn, có thể bỏ qua để ra MVP nhanh hơn
- Mỗi task tham chiếu requirements cụ thể để đảm bảo traceability
- Property tests dùng thư viện `fast-check`
- Services dùng `Promise.resolve()` với delay nhỏ (50-100ms) để simulate network
- Icon components dùng `React.memo` để tránh re-render không cần thiết
