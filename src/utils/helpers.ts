import type { TicketStatus, OrderStatus, RoomStatus } from '../types';

/**
 * Định dạng tiền tệ VND
 * formatCurrency(85000) → "85.000đ"
 * formatCurrency(1200000) → "1.200.000đ"
 */
export function formatCurrency(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ';
}

/**
 * Định dạng ngày theo dd/MM/yyyy
 * formatDate(new Date('2024-05-24')) → "24/05/2024"
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Thời gian tương đối bằng tiếng Việt
 * formatRelativeTime(2 phút trước) → "2 phút trước"
 * formatRelativeTime(1 giờ trước) → "1 giờ trước"
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'Vừa xong';
  if (diffMin < 60) return `${diffMin} phút trước`;
  if (diffHour < 24) return `${diffHour} giờ trước`;
  if (diffDay === 1) return 'Hôm qua';
  if (diffDay < 7) return `${diffDay} ngày trước`;
  if (diffDay < 30) return `${Math.floor(diffDay / 7)} tuần trước`;
  return formatDate(d);
}

/**
 * Ẩn số điện thoại, chỉ hiện visibleDigits ký tự cuối
 * maskPhone("0901234567") → "***4567"
 * maskPhone("0901234567", 4) → "***4567"
 */
export function maskPhone(phone: string, visibleDigits = 4): string {
  if (!phone || phone.length <= visibleDigits) return phone;
  const visible = phone.slice(-visibleDigits);
  return `***${visible}`;
}

/**
 * Tạo mã vé ngẫu nhiên 6 ký tự alphanumeric in hoa
 * generateTicketCode() → "A8F3K2"
 */
export function generateTicketCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Tính tỷ lệ thắng
 * calculateWinRate(2, 84) → "2.4%"
 */
export function calculateWinRate(userTickets: number, totalTickets: number): string {
  if (totalTickets <= 0) return '0%';
  const rate = (userTickets / totalTickets) * 100;
  return `${rate % 1 === 0 ? rate.toFixed(0) : rate.toFixed(1)}%`;
}

/**
 * Label trạng thái vé bằng tiếng Việt
 */
export function getTicketStatusLabel(status: TicketStatus): string {
  const labels: Record<TicketStatus, string> = {
    available: 'Có sẵn',
    locked: 'Đã khóa',
    used: 'Đã dùng',
    expired: 'Hết hạn',
    won: 'Đã thắng',
    lost: 'Không thắng',
  };
  return labels[status] ?? status;
}

/**
 * Label trạng thái đơn hàng bằng tiếng Việt
 */
export function getOrderStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    pending: 'Chờ xác nhận',
    confirmed: 'Đã xác nhận',
    preparing: 'Đang chuẩn bị',
    ready: 'Sẵn sàng',
    delivered: 'Đã giao',
    cancelled: 'Đã hủy',
  };
  return labels[status] ?? status;
}

/**
 * Label trạng thái phòng quay bằng tiếng Việt
 */
export function getRoomStatusLabel(status: RoomStatus): string {
  const labels: Record<RoomStatus, string> = {
    waiting: 'Chờ đủ vé',
    filling: 'Đang điền vé',
    full: 'Đã đầy',
    drawing: 'Đang quay',
    completed: 'Đã hoàn thành',
    cancelled: 'Đã hủy',
  };
  return labels[status] ?? status;
}

/**
 * Tạo ID ngẫu nhiên
 */
export function generateId(prefix = 'id'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Delay giả lập network (dùng trong mock services)
 */
export function delay(ms = 80): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
