import React, { useState } from 'react';
import { formatCurrency } from '../../utils/helpers';
import type { CartItem, Order } from '../../types';
import { calcTicketsEarned, placeOrder, type PaymentMethod } from './utils';

interface CartPageProps {
  items: CartItem[];
  onAdd: (item: CartItem['menuItem']) => void;
  onRemove: (id: string) => void;
  onBack: () => void;
  onOrderPlaced?: (order?: Order) => void;
}

// ─── Cart Item Row ────────────────────────────────────────────────────────────
const CartItemRow: React.FC<{
  item: CartItem;
  onAdd: (item: CartItem['menuItem']) => void;
  onRemove: (id: string) => void;
}> = ({ item, onAdd, onRemove }) => (
  <div className="bg-white rounded-2xl p-4 flex gap-3 items-center shadow-sm">
    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#ffe1e3]">
      <img src={item.menuItem.imageUrl} alt={item.menuItem.name} className="w-full h-full object-cover" />
    </div>
    <div className="flex-1 min-w-0">
      <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-sm line-clamp-1">
        {item.menuItem.name}
      </h3>
      <p className="text-sm text-[#824c54] mt-0.5">{formatCurrency(item.menuItem.price)}</p>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center bg-[#ffeced] rounded-full px-1 py-1 gap-1">
          <button
            onClick={() => onRemove(item.menuItem.id)}
            className="w-7 h-7 rounded-full bg-white text-[#ba0014] flex items-center justify-center active:scale-90 transition-all shadow-sm"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H5v-2h14v2z" /></svg>
          </button>
          <span className="px-3 font-bold text-[#ba0014] text-sm">{item.quantity}</span>
          <button
            onClick={() => onAdd(item.menuItem)}
            className="w-7 h-7 rounded-full bg-[#ba0014] text-white flex items-center justify-center active:scale-90 transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>
          </button>
        </div>
        <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-[#ba0014] text-sm">
          {formatCurrency(item.menuItem.price * item.quantity)}
        </span>
      </div>
    </div>
  </div>
);

// ─── Ticket Banner ────────────────────────────────────────────────────────────
const TicketBanner: React.FC<{ count: number }> = ({ count }) => (
  <div className="bg-[#ba0014] text-white p-5 rounded-2xl shadow-xl relative overflow-hidden"
    style={{
      maskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
      WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 12px, black 13px), radial-gradient(circle at 100% 50%, transparent 12px, black 13px)',
    }}>
    <div className="absolute -right-3 -top-3 opacity-20 pointer-events-none">
      <svg width="80" height="80" viewBox="0 0 24 24" fill="white">
        <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
      </svg>
    </div>
    <div className="flex items-center gap-4 relative z-10">
      <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
        </svg>
      </div>
      <div>
        <p className="text-white/80 font-medium text-sm">🎟 Bạn sẽ nhận:</p>
        <h4 className="text-2xl font-['Plus_Jakarta_Sans'] font-black tracking-tight">
          {count} VÉ QUAY THƯỞNG
        </h4>
      </div>
    </div>
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export const CartPage: React.FC<CartPageProps> = ({ items, onAdd, onRemove, onBack, onOrderPlaced }) => {
  const [payment, setPayment] = useState<PaymentMethod>('cash');
  const [placing, setPlacing] = useState(false);

  const subtotal = items.reduce((s, ci) => s + ci.menuItem.price * ci.quantity, 0);
  const ticketsEarned = calcTicketsEarned(items);

  const handleCheckout = async () => {
    if (placing || items.length === 0) return;
    setPlacing(true);
    try {
      const order = await placeOrder(items, payment);
      onOrderPlaced?.(order);
      onBack();
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff4f4]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-4 h-14 border-b border-[#ffd2d6]/30">
        <div className="flex items-center gap-2">
          <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#ffe1e3] active:scale-95 transition-transform">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ba0014"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" /></svg>
          </button>
          <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-[#ba0014]">Giỏ hàng</h1>
        </div>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#ba0014">
          <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
        </svg>
      </header>

      <div className="px-4 py-5 space-y-5 pb-32">
        {/* Items */}
        <section className="space-y-3">
          <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#4d2128]">Món đã chọn</h2>
          {items.map((ci) => (
            <CartItemRow key={ci.menuItem.id} item={ci} onAdd={onAdd} onRemove={onRemove} />
          ))}
        </section>

        <TicketBanner count={ticketsEarned} />

        {/* Payment */}
        <section className="space-y-3">
          <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#4d2128]">Phương thức thanh toán</h2>
          <div className="space-y-2">
            {([
              { value: 'cash', label: 'Tiền mặt', icon: '💵' },
              { value: 'online', label: 'Thanh toán Online', icon: '💳' },
            ] as const).map((opt) => (
              <label key={opt.value} className={`flex items-center justify-between p-4 bg-white rounded-2xl cursor-pointer border-2 transition-all ${payment === opt.value ? 'border-[#ba0014]' : 'border-transparent'}`}>
                <div className="flex items-center gap-3">
                  <span className="text-lg">{opt.icon}</span>
                  <span className="font-['Be_Vietnam_Pro'] font-medium text-[#4d2128]">{opt.label}</span>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={payment === opt.value}
                  onChange={() => setPayment(opt.value)}
                  className="w-4 h-4 accent-[#ba0014]"
                />
              </label>
            ))}
          </div>
        </section>

        {/* Summary */}
        <section className="bg-[#ffeced] rounded-2xl p-4 space-y-2">
          <div className="flex justify-between text-[#824c54] text-sm">
            <span>Tạm tính</span>
            <span className="font-semibold">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[#824c54] text-sm">
            <span>Phí giao hàng</span>
            <span className="font-semibold text-[#9c3f00]">Miễn phí</span>
          </div>
          <div className="pt-2 border-t border-[#de9ca4]/30 flex justify-between items-end">
            <span className="font-bold text-[#4d2128]">Tổng cộng</span>
            <span className="text-2xl font-['Plus_Jakarta_Sans'] font-black text-[#ba0014]">
              {formatCurrency(subtotal)}
            </span>
          </div>
        </section>
      </div>

      {/* Sticky checkout */}
      <div className="fixed-overlay fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-[#ffd2d6]/30 z-50">
        <button
          onClick={handleCheckout}
          disabled={placing || items.length === 0}
          className="w-full py-4 px-6 rounded-full text-white font-['Plus_Jakarta_Sans'] font-extrabold text-base shadow-lg flex items-center justify-between active:scale-95 transition-all disabled:opacity-60"
          style={{ background: 'linear-gradient(135deg, #ba0014 0%, #ff5a51 100%)' }}
        >
          <span>{placing ? 'Đang xử lý...' : 'THANH TOÁN NGAY'}</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium opacity-80 italic">+{ticketsEarned} Vé</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
          </div>
        </button>
      </div>
    </div>
  );
};

export default CartPage;
