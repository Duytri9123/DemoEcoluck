// Static content — no API needed for rules page
// Future: fetch from CMS or backend

export interface RuleItem {
  icon: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CORE_RULES: RuleItem[] = [
  { icon: '🎟', text: '1 món = 1 vé' },
  { icon: '🔂', text: 'Vé dùng 1 lần' },
  { icon: '🚫', text: 'Không hoàn vé' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Tôi có thể tặng vé cho bạn bè không?',
    answer: 'Hiện tại tính năng tặng vé chưa được hỗ trợ. Mỗi vé gắn liền với tài khoản đặt hàng.',
  },
  {
    question: 'Giải thưởng được gửi như thế nào?',
    answer: 'Voucher sẽ được gửi trực tiếp vào ví của bạn. Quà hiện vật sẽ có nhân viên liên hệ xác nhận địa chỉ.',
  },
];
