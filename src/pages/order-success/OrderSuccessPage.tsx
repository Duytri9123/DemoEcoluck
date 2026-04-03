import React from 'react';
import type { Order } from '../../types';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { formatOrderCode, getTicketsEarned } from './utils';

interface OrderSuccessPageProps {
	order: Order;
	onGoHome: () => void;
	onChooseRoom: () => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({
	order,
	onGoHome,
	onChooseRoom,
}) => {
	const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
	const ticketsEarned = getTicketsEarned(order);

	return (
		<div className="min-h-screen bg-[#fff4f4] px-4 py-8">
			<div className="max-w-md mx-auto bg-white rounded-3xl shadow-lg p-6 space-y-6 border border-[#ffd2d6]/40">
				<div className="text-center space-y-3">
					<div className="w-16 h-16 mx-auto rounded-full bg-[#e8f8eb] flex items-center justify-center">
						<svg width="34" height="34" viewBox="0 0 24 24" fill="#0f9d58" aria-hidden="true">
							<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
						</svg>
					</div>
					<h1 className="font-['Plus_Jakarta_Sans'] text-2xl font-black text-[#4d2128]">
						Đặt hàng thành công
					</h1>
					<p className="text-sm text-[#824c54] leading-relaxed">
						Đơn hàng của bạn đã được ghi nhận. Vé quay thưởng đã được cộng vào tài khoản.
					</p>
				</div>

				<section className="rounded-2xl bg-[#ffeced] p-4 space-y-2">
					<div className="flex items-center justify-between text-sm">
						<span className="text-[#824c54]">Mã đơn hàng</span>
						<span className="font-bold text-[#4d2128]">{formatOrderCode(order.id)}</span>
					</div>
					<div className="flex items-center justify-between text-sm">
						<span className="text-[#824c54]">Thời gian</span>
						<span className="font-semibold text-[#4d2128]">{formatDate(order.createdAt)}</span>
					</div>
					<div className="flex items-center justify-between text-sm">
						<span className="text-[#824c54]">Số món</span>
						<span className="font-semibold text-[#4d2128]">{itemCount}</span>
					</div>
					<div className="flex items-center justify-between text-sm">
						<span className="text-[#824c54]">Tổng thanh toán</span>
						<span className="font-black text-[#ba0014]">{formatCurrency(order.totalAmount)}</span>
					</div>
				</section>

				<section className="rounded-2xl bg-[#ba0014] text-white p-4 flex items-center justify-between">
					<div>
						<p className="text-xs uppercase tracking-wider text-white/80">Vé nhận được</p>
						<p className="font-['Plus_Jakarta_Sans'] text-2xl font-black">+{ticketsEarned}</p>
					</div>
					<svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
					</svg>
				</section>

				<div className="grid grid-cols-1 gap-3">
					<button
						onClick={onChooseRoom}
						className="w-full py-3.5 rounded-2xl bg-[#ba0014] text-white font-['Plus_Jakarta_Sans'] font-extrabold active:scale-95 transition-transform"
					>
						Chọn phòng quay
					</button>
					<button
						onClick={onGoHome}
						className="w-full py-3.5 rounded-2xl bg-[#ffd709] text-[#6c5a00] font-['Plus_Jakarta_Sans'] font-extrabold active:scale-95 transition-transform"
					>
						Về trang chủ
					</button>
				</div>
			</div>
		</div>
	);
};

export default OrderSuccessPage;
