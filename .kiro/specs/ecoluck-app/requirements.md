# Requirements Document

## Introduction

EcoLuck App Foundation thiết lập toàn bộ cơ sở hạ tầng cho Zalo Mini App EcoLuck — bao gồm TypeScript types, mock data, 6 services, shared components, SVG icons, helper functions, và custom hooks. Layer này là nền tảng để các tính năng cụ thể (mua vé, phòng quay, đặt món) xây dựng lên trên. Tech stack: React 18 + TypeScript + Tailwind CSS v4 + Vite.

## Glossary

- **System**: Toàn bộ EcoLuck App Foundation layer
- **TicketService**: Service quản lý vé (ticket) của người dùng
- **OrderService**: Service quản lý đơn hàng
- **DrawRoomService**: Service quản lý phòng quay thưởng
- **StoreService**: Service quản lý cửa hàng và menu
- **NotificationService**: Service quản lý thông báo
- **UserService**: Service quản lý thông tin người dùng
- **TicketStatus**: Trạng thái vé: `available` | `locked` | `used` | `expired` | `won` | `lost`
- **OrderStatus**: Trạng thái đơn hàng: `pending` | `confirmed` | `preparing` | `ready` | `delivered` | `cancelled`
- **RoomStatus**: Trạng thái phòng quay: `waiting` | `filling` | `full` | `drawing` | `completed` | `cancelled`
- **MockData**: Dữ liệu giả lập tĩnh dùng cho development và testing
- **Helper**: Hàm tiện ích thuần túy (pure function) trong `utils/helpers.ts`
- **Hook**: React custom hook trong thư mục `hooks/`

---

## Requirements

### Requirement 1: TypeScript Domain Types

**User Story:** As a developer, I want strongly-typed domain entities, so that I can build features with type safety and IDE support.

#### Acceptance Criteria

1. THE System SHALL define a `User` interface với các fields: `id`, `zaloId`, `displayName`, `phone`, `avatarUrl`, `ticketBalance`, `totalOrders`, `totalWins`, `joinedAt`
2. THE System SHALL define a `Ticket` interface với các fields: `id`, `code`, `userId`, `orderId`, `roomId` (optional), `status` (TicketStatus), `issuedAt`, `expiresAt`, và các optional timestamp fields
3. THE System SHALL define a `DrawRoom` interface với các fields: `id`, `name`, `description`, `maxTickets`, `currentTickets`, `prizeDescription`, `prizeValue`, `status` (RoomStatus), `participants`, `drawResult` (optional), `createdAt`, `scheduledDrawAt` (optional)
4. THE System SHALL define `Order`, `OrderItem`, `CartItem`, `Store`, `MenuItem`, `Notification`, `LeaderboardEntry`, `TicketLedgerEntry`, `RoomParticipant`, `DrawResult` interfaces
5. THE System SHALL define union types `TicketStatus`, `OrderStatus`, `RoomStatus`, `NotificationType` với đầy đủ các giá trị theo thiết kế
6. THE System SHALL export tất cả types từ file `src/types/index.ts`

---

### Requirement 2: Mock Data

**User Story:** As a developer, I want comprehensive mock data for all entities, so that I can develop and test UI components without a backend.

#### Acceptance Criteria

1. THE System SHALL provide `MOCK_USERS` với ít nhất 3 User objects
2. THE System SHALL provide `MOCK_TICKETS` với ít nhất 10 Ticket objects bao gồm đầy đủ các TicketStatus khác nhau
3. THE System SHALL provide `MOCK_DRAW_ROOMS` với ít nhất 3 DrawRoom objects: 1 trạng thái `waiting`, 1 trạng thái `filling`, 1 trạng thái `completed`
4. THE System SHALL provide `MOCK_STORES` với ít nhất 2 Store objects và `MOCK_MENU_ITEMS` tương ứng
5. THE System SHALL provide `MOCK_ORDERS` với ít nhất 5 Order objects bao gồm các OrderStatus khác nhau
6. THE System SHALL provide `MOCK_NOTIFICATIONS` với ít nhất 8 Notification objects
7. THE System SHALL provide `MOCK_LEADERBOARD` với ít nhất 10 LeaderboardEntry objects
8. THE System SHALL provide `MOCK_TICKET_LEDGER` với các TicketLedgerEntry tương ứng với MOCK_TICKETS
9. WHEN mock data được import, THE System SHALL ensure mỗi object tuân thủ đúng TypeScript interface tương ứng

---

### Requirement 3: ticketService

**User Story:** As a developer, I want a ticket service, so that I can manage ticket lifecycle (issue, lock, query) in a consistent way.

#### Acceptance Criteria

1. WHEN `getTickets(userId)` được gọi, THE TicketService SHALL trả về mảng Ticket thuộc về userId đó
2. WHEN `getAvailableTickets(userId)` được gọi, THE TicketService SHALL trả về chỉ các Ticket có status `available`
3. WHEN `issueTickets(userId, orderId, quantity)` được gọi với quantity > 0, THE TicketService SHALL tạo và trả về mảng Ticket mới với status `available`
4. WHEN `lockTicket(ticketId, roomId)` được gọi trên ticket có status `available`, THE TicketService SHALL cập nhật ticket với status `locked` và roomId tương ứng
5. IF `lockTicket` được gọi trên ticket không có status `available`, THEN THE TicketService SHALL throw Error với message mô tả rõ lý do
6. WHEN `getTicketBalance(userId)` được gọi, THE TicketService SHALL trả về số nguyên không âm bằng số lượng tickets `available` của user
7. WHEN `getTicketLedger(userId)` được gọi, THE TicketService SHALL trả về mảng TicketLedgerEntry theo thứ tự thời gian giảm dần

---

### Requirement 4: orderService

**User Story:** As a developer, I want an order service, so that I can place orders, track their status, and automatically earn tickets.

#### Acceptance Criteria

1. WHEN `placeOrder(userId, storeId, items, note?)` được gọi với items không rỗng, THE OrderService SHALL tạo Order mới với status `pending` và tính `totalAmount` từ items
2. WHEN `placeOrder` tạo Order thành công, THE OrderService SHALL tự động issue tickets tương ứng với `store.ticketsPerOrder`
3. IF `placeOrder` được gọi với items rỗng, THEN THE OrderService SHALL throw Error
4. WHEN `cancelOrder(orderId)` được gọi trên Order có status `pending` hoặc `confirmed`, THE OrderService SHALL cập nhật status thành `cancelled`
5. IF `cancelOrder` được gọi trên Order không ở trạng thái `pending` hoặc `confirmed`, THEN THE OrderService SHALL throw Error
6. WHEN `updateOrderStatus(orderId, status)` được gọi, THE OrderService SHALL cập nhật và trả về Order với status mới
7. WHEN `getOrdersByStatus(userId, status)` được gọi, THE OrderService SHALL trả về chỉ các Order của userId với status tương ứng

---

### Requirement 5: drawRoomService

**User Story:** As a developer, I want a draw room service, so that I can manage lottery rooms where users join with tickets and winners are drawn.

#### Acceptance Criteria

1. WHEN `getRooms()` được gọi, THE DrawRoomService SHALL trả về tất cả DrawRoom objects
2. WHEN `getRoomsByStatus(status)` được gọi, THE DrawRoomService SHALL trả về chỉ các phòng có RoomStatus tương ứng
3. WHEN `joinRoom(roomId, userId, ticketIds)` được gọi với room có status `waiting` hoặc `filling` và ticketIds hợp lệ, THE DrawRoomService SHALL tăng `currentTickets`, thêm participant, và lock tất cả tickets trong ticketIds
4. IF `joinRoom` được gọi khi `currentTickets + ticketIds.length > maxTickets`, THEN THE DrawRoomService SHALL throw Error
5. IF `joinRoom` được gọi với room không ở trạng thái `waiting` hoặc `filling`, THEN THE DrawRoomService SHALL throw Error
6. WHEN `currentTickets` đạt `maxTickets` sau khi joinRoom, THE DrawRoomService SHALL cập nhật room.status thành `full`
7. WHEN `getLeaderboard()` được gọi, THE DrawRoomService SHALL trả về mảng LeaderboardEntry được sắp xếp theo `totalWins` giảm dần

---

### Requirement 6: storeService

**User Story:** As a developer, I want a store service, so that I can browse stores, view menus, and search for food options.

#### Acceptance Criteria

1. WHEN `getStores()` được gọi, THE StoreService SHALL trả về tất cả Store objects
2. WHEN `getMenuItems(storeId)` được gọi, THE StoreService SHALL trả về tất cả MenuItem thuộc storeId đó
3. WHEN `getMenuByCategory(storeId, category)` được gọi, THE StoreService SHALL trả về chỉ các MenuItem có category tương ứng
4. WHEN `searchStores(query)` được gọi với query không rỗng, THE StoreService SHALL trả về các Store có name hoặc categories chứa query (case-insensitive)
5. IF `getStoreById(storeId)` được gọi với storeId không tồn tại, THEN THE StoreService SHALL trả về `null`

---

### Requirement 7: notificationService

**User Story:** As a developer, I want a notification service, so that I can display and manage user notifications across the app.

#### Acceptance Criteria

1. WHEN `getNotifications(userId)` được gọi, THE NotificationService SHALL trả về tất cả Notification của userId, sắp xếp theo `createdAt` giảm dần
2. WHEN `getUnreadCount(userId)` được gọi, THE NotificationService SHALL trả về số lượng Notification có `isRead = false` của userId
3. WHEN `markAsRead(notificationId)` được gọi, THE NotificationService SHALL cập nhật Notification với `isRead = true` và trả về Notification đã cập nhật
4. WHEN `markAllAsRead(userId)` được gọi, THE NotificationService SHALL cập nhật tất cả Notification của userId thành `isRead = true`
5. WHEN `createNotification(data)` được gọi, THE NotificationService SHALL tạo Notification mới với `id` tự sinh, `createdAt` là thời điểm hiện tại, và `isRead = false`

---

### Requirement 8: userService

**User Story:** As a developer, I want a user service, so that I can retrieve and update user profile and stats.

#### Acceptance Criteria

1. WHEN `getCurrentUser()` được gọi, THE UserService SHALL trả về User hiện tại hoặc `null` nếu chưa đăng nhập
2. WHEN `getUserById(userId)` được gọi với userId hợp lệ, THE UserService SHALL trả về User tương ứng
3. IF `getUserById(userId)` được gọi với userId không tồn tại, THEN THE UserService SHALL trả về `null`
4. WHEN `updateProfile(userId, data)` được gọi, THE UserService SHALL cập nhật chỉ các fields `displayName` và/hoặc `avatarUrl` và trả về User đã cập nhật
5. WHEN `getUserStats(userId)` được gọi, THE UserService SHALL trả về object chứa `totalOrders`, `totalWins`, và `ticketBalance` của user

---

### Requirement 9: Helper Functions

**User Story:** As a developer, I want utility helper functions, so that I can format and transform data consistently across the app.

#### Acceptance Criteria

1. WHEN `formatCurrency(amount)` được gọi với số nguyên không âm, THE System SHALL trả về chuỗi kết thúc bằng `đ` với dấu chấm phân cách hàng nghìn (ví dụ: `85.000đ`)
2. WHEN `formatDate(date)` được gọi, THE System SHALL trả về chuỗi theo định dạng `dd/MM/yyyy`
3. WHEN `formatRelativeTime(date)` được gọi với date trong quá khứ, THE System SHALL trả về chuỗi tiếng Việt mô tả thời gian tương đối (ví dụ: "2 phút trước", "1 giờ trước", "Hôm qua")
4. WHEN `maskPhone(phone, visibleDigits?)` được gọi, THE System SHALL trả về chuỗi ẩn tất cả ký tự trừ `visibleDigits` cuối (mặc định 4), thay thế bằng `***`
5. WHEN `generateTicketCode()` được gọi, THE System SHALL trả về chuỗi đúng 6 ký tự chỉ gồm chữ cái in hoa và chữ số (alphanumeric)
6. WHEN `calculateWinRate(userTickets, totalTickets)` được gọi với `totalTickets > 0` và `userTickets <= totalTickets`, THE System SHALL trả về chuỗi kết thúc bằng `%` biểu diễn tỷ lệ phần trăm
7. WHEN `getTicketStatusLabel(status)` được gọi với mỗi TicketStatus, THE System SHALL trả về label tiếng Việt tương ứng: `available`→"Có sẵn", `locked`→"Đã khóa", `used`→"Đã dùng", `expired`→"Hết hạn", `won`→"Đã thắng", `lost`→"Không thắng"
8. WHEN `getOrderStatusLabel(status)` được gọi với mỗi OrderStatus, THE System SHALL trả về label tiếng Việt tương ứng: `pending`→"Chờ xác nhận", `confirmed`→"Đã xác nhận", `preparing`→"Đang chuẩn bị", `ready`→"Sẵn sàng", `delivered`→"Đã giao", `cancelled`→"Đã hủy"
9. WHEN `getRoomStatusLabel(status)` được gọi với mỗi RoomStatus, THE System SHALL trả về label tiếng Việt tương ứng: `waiting`→"Chờ đủ vé", `filling`→"Đang điền vé", `full`→"Đã đầy", `drawing`→"Đang quay", `completed`→"Đã hoàn thành", `cancelled`→"Đã hủy"

---

### Requirement 10: Layout Components

**User Story:** As a developer, I want layout components (TopAppBar, BottomNavBar), so that I can provide consistent navigation across all pages.

#### Acceptance Criteria

1. WHEN `TopAppBar` được render với `title`, THE System SHALL hiển thị tiêu đề đó
2. WHEN `TopAppBar` được render với `showBack = true`, THE System SHALL hiển thị nút back và gọi `onBack` khi được nhấn
3. WHEN `BottomNavBar` được render, THE System SHALL hiển thị 5 tabs: Trang chủ, Chat, Tin tức, Vòng quay, Cá nhân
4. WHEN `BottomNavBar` nhận `activeTab`, THE System SHALL highlight tab tương ứng với màu primary (`#ba0014`)
5. WHEN tab được nhấn trong `BottomNavBar`, THE System SHALL gọi `onTabChange` với tên tab tương ứng
6. WHERE `notificationCount > 0`, THE BottomNavBar SHALL hiển thị badge số trên tab tương ứng

---

### Requirement 11: Common Components

**User Story:** As a developer, I want shared UI components (TicketCard, RoomCard, ProgressBar, StatusBadge, TicketCountDisplay, NotificationItem), so that I can build consistent feature UIs quickly.

#### Acceptance Criteria

1. WHEN `TicketCard` được render với một Ticket, THE System SHALL hiển thị ticket code, StatusBadge, và thời hạn của vé
2. WHEN `RoomCard` được render với một DrawRoom, THE System SHALL hiển thị ProgressBar điền vé, thông tin giải thưởng, và số lượng participants
3. WHEN `ProgressBar` được render với `value` và `max`, THE System SHALL hiển thị thanh tiến trình với tỷ lệ `value/max * 100%`
4. IF `ProgressBar` nhận `value` ngoài khoảng [0, max], THEN THE System SHALL clamp giá trị về khoảng hợp lệ
5. WHEN `StatusBadge` được render với status và type, THE System SHALL hiển thị màu nền đúng theo color mapping trong thiết kế
6. WHEN `NotificationItem` được render với Notification chưa đọc, THE System SHALL hiển thị visual indicator phân biệt với notification đã đọc
7. WHEN `NotificationItem` được click, THE System SHALL gọi `onClick` với Notification tương ứng

---

### Requirement 12: Button Components

**User Story:** As a developer, I want a consistent set of button components, so that I can build interactive UIs with proper visual hierarchy.

#### Acceptance Criteria

1. THE System SHALL provide `PrimaryButton` với background màu primary (`#ba0014`) và text màu trắng
2. THE System SHALL provide `SecondaryButton` với background màu secondary-container và text màu secondary
3. THE System SHALL provide `OutlineButton` với border màu primary, text màu primary, và background transparent
4. WHEN bất kỳ button nào nhận `disabled = true`, THE System SHALL ngăn không gọi `onClick` và hiển thị visual disabled state
5. WHEN bất kỳ button nào nhận `loading = true`, THE System SHALL hiển thị loading indicator và ngăn không gọi `onClick`
6. WHEN `FloatingCartButton` được render với `itemCount > 0`, THE System SHALL hiển thị số lượng items và `totalAmount` đã được format bằng `formatCurrency`
7. WHEN `IconButton` nhận `badge > 0`, THE System SHALL hiển thị badge số trên icon

---

### Requirement 13: SVG Icon Components

**User Story:** As a developer, I want a set of reusable SVG icon components, so that I can use consistent iconography throughout the app.

#### Acceptance Criteria

1. THE System SHALL export 19 icon components: `TicketIcon`, `CasinoIcon`, `RestaurantIcon`, `NotificationIcon`, `PersonIcon`, `HomeIcon`, `ChatIcon`, `NewspaperIcon`, `CheckCircleIcon`, `WarningIcon`, `QRCodeIcon`, `ShareIcon`, `DownloadIcon`, `ArrowBackIcon`, `ChevronRightIcon`, `AddIcon`, `RemoveIcon`, `StarIcon`, `TrophyIcon`
2. WHEN một icon được render với `size` prop, THE System SHALL render SVG với width và height bằng giá trị `size`
3. WHEN một icon được render với `color` prop, THE System SHALL áp dụng màu đó cho SVG
4. WHEN một icon được render không có props, THE System SHALL sử dụng giá trị mặc định `size = 24` và `color = 'currentColor'`

---

### Requirement 14: Custom Hooks

**User Story:** As a developer, I want custom React hooks for tickets, cart, and notifications, so that I can manage shared state cleanly across components.

#### Acceptance Criteria

1. WHEN `useTickets(userId)` được sử dụng, THE System SHALL trả về danh sách tickets, trạng thái loading, và hàm refresh
2. WHEN `useCart()` được sử dụng, THE System SHALL trả về cart items, tổng số lượng, tổng tiền, và các hàm `addItem`, `removeItem`, `clearCart`
3. WHEN `addItem(menuItem)` được gọi với item đã có trong cart, THE System SHALL tăng quantity của item đó thay vì thêm item mới
4. WHEN `removeItem(menuItemId)` được gọi, THE System SHALL giảm quantity; nếu quantity về 0 thì xóa item khỏi cart
5. WHEN `useNotifications(userId)` được sử dụng, THE System SHALL trả về danh sách notifications, `unreadCount`, và hàm `markAsRead`
6. WHEN `markAsRead(notificationId)` được gọi từ hook, THE System SHALL cập nhật state local ngay lập tức và gọi `notificationService.markAsRead`

---

### Requirement 15: Error Handling

**User Story:** As a developer, I want consistent error handling across all services, so that UI components can display meaningful error states.

#### Acceptance Criteria

1. IF một service method nhận input không hợp lệ, THEN THE System SHALL throw Error với message tiếng Việt mô tả rõ lý do
2. IF `joinRoom` được gọi khi phòng đã đầy, THEN THE DrawRoomService SHALL throw Error với message "Phòng đã đầy"
3. IF `lockTicket` được gọi trên ticket đã bị lock, THEN THE TicketService SHALL throw Error với message "Vé đã bị khóa"
4. WHEN một service trả về empty array, THE System SHALL trả về mảng rỗng (không throw Error)

---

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
