import React, { useState, useEffect } from 'react';
import { ProgressBar } from '../../components/common/ProgressBar';
import { FloatingCartButton } from '../../components/buttons/FloatingCartButton';
import { formatCurrency } from '../../utils/helpers';
import type { CartItem, MenuItem } from '../../types';
import { fetchMenuItems, FOOD_IMAGES, CATEGORIES } from './utils';

interface HomePageProps {
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (id: string) => void;
  totalCount: number;
  totalAmount: number;
  onOpenCart: () => void;
  onViewDrawRoom?: () => void;
}

// ─── Hero Banner ─────────────────────────────────────────────────────────────
const HeroBanner: React.FC<{ onViewPrize?: () => void }> = ({ onViewPrize }) => (
  <section className="relative overflow-hidden bg-[#ba0014] rounded-2xl p-5 shadow-xl">
    <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffd709] opacity-20 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,118,107,0.3),transparent)] pointer-events-none" />

    <div className="relative z-10 flex flex-col gap-4">
      <div>
        <span className="text-[#ffd709] font-['Plus_Jakarta_Sans'] font-extrabold uppercase tracking-widest text-[10px]">
          Cơ Hội Trúng Lớn
        </span>
        <h2 className="text-white font-['Plus_Jakarta_Sans'] font-black text-2xl leading-tight mt-0.5">
          Mỗi món = 1 vé quay thưởng
        </h2>
        <p className="text-white/80 text-sm mt-1">Đủ 1000 vé → quay trúng quà!</p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="text-[#ffd709] font-['Plus_Jakarta_Sans'] font-bold text-lg">
            720 <span className="text-[11px] text-white/70 font-normal uppercase">/ 1000 vé</span>
          </span>
          <span className="text-white/70 text-[10px] font-medium uppercase tracking-tight">
            72% Hoàn thành
          </span>
        </div>
        <ProgressBar value={720} max={1000} color="secondary" size="md" animated />
      </div>

      <button
        onClick={onViewPrize}
        className="mt-1 bg-[#ffd709] text-[#6c5a00] font-['Plus_Jakarta_Sans'] font-bold py-3 px-5 rounded-xl self-start flex items-center gap-2 active:scale-95 transition-all shadow-lg text-sm"
      >
        Xem giải thưởng
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
        </svg>
      </button>
    </div>

    <div className="absolute -right-3 -bottom-4 w-28 h-28 rotate-12 drop-shadow-2xl pointer-events-none">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGR2lBM51FYoJ6yuAZzmY6xOmzGZz0c852C4PJA_yyzwiKSFY6qEONd9hd5uD2R5tfGqA5OQtxX5tKKaWFVNeQOw9QkEYZhiXB2fUywloX4eSuY1BWbg_Rtd3tNYr-9q7gIZYScKlRKkzel6Px13DnYUtUz7Cxqt8LRzJ8sLH2mikfxXsr7LEGt9oNc9eAoUiYQEqiY-upyR41IMWs-xvo5s09_mGBrIYLT6ciZgQlH4PT4cUYvL_arL4m375QC_CZ7dJM0-Eoy7Dz"
        alt="Pizza"
        className="w-full h-full object-cover rounded-2xl border-4 border-white"
      />
    </div>
  </section>
);

// ─── Category Filter ──────────────────────────────────────────────────────────
interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ active, onChange }) => (
  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
    {CATEGORIES.map((cat) => (
      <button
        key={cat}
        onClick={() => onChange(cat)}
        className={`flex-shrink-0 px-5 py-2 rounded-full font-['Be_Vietnam_Pro'] font-semibold text-sm transition-all active:scale-95 ${
          active === cat ? 'bg-[#ba0014] text-white shadow-md' : 'bg-[#ffe1e3] text-[#4d2128]'
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

// ─── Menu Item Card ───────────────────────────────────────────────────────────
interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: string) => void;
}

const MenuCard: React.FC<MenuCardProps> = ({ item, quantity, onAdd, onRemove }) => {
  const imgSrc = FOOD_IMAGES[item.id] ?? item.imageUrl;

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-[#ffd2d6]/30 flex flex-col gap-3">
      <div className="relative h-32 rounded-xl overflow-hidden">
        <img src={imgSrc} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute top-2 left-2 bg-[#ffd709] text-[#6c5a00] text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 12c0-1.1.9-2 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2z" />
          </svg>
          +1 VÉ
        </div>
      </div>

      <div>
        <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[#4d2128] text-sm line-clamp-1">
          {item.name}
        </h3>
        <p className="text-[#6c5a00] font-['Plus_Jakarta_Sans'] font-extrabold text-base mt-0.5">
          {formatCurrency(item.price)}
        </p>
      </div>

      {quantity > 0 ? (
        <div className="flex items-center justify-between bg-[#ffeced] rounded-full p-1 mt-auto">
          <button
            onClick={() => onRemove(item.id)}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#ba0014] active:scale-90 transition-all shadow-sm"
            aria-label="Giảm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13H5v-2h14v2z" />
            </svg>
          </button>
          <span className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#4d2128]">{quantity}</span>
          <button
            onClick={() => onAdd(item)}
            className="w-8 h-8 rounded-full bg-[#ba0014] text-white flex items-center justify-center active:scale-90 transition-all"
            aria-label="Tăng"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
          </button>
        </div>
      ) : (
        <button
          onClick={() => onAdd(item)}
          className="w-full bg-[#ffd709] text-[#6c5a00] font-['Plus_Jakarta_Sans'] font-bold py-2 rounded-full text-xs active:scale-95 transition-all mt-auto"
        >
          Thêm vào giỏ
        </button>
      )}
    </div>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────
export const HomePage: React.FC<HomePageProps> = ({
  cartItems,
  onAddToCart,
  onRemoveFromCart,
  totalCount,
  totalAmount,
  onOpenCart,
  onViewDrawRoom,
}) => {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchMenuItems().then((data) => {
      if (!cancelled) { setMenuItems(data); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, []);

  const filtered = activeCategory === 'Tất cả'
    ? menuItems
    : menuItems.filter((m) => m.category === activeCategory);

  const getQty = (id: string) => cartItems.find((ci) => ci.menuItem.id === id)?.quantity ?? 0;

  return (
    <div className="space-y-5">
      <HeroBanner onViewPrize={onViewDrawRoom} />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

      {loading ? (
        <div className="grid grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl h-52 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              quantity={getQty(item.id)}
              onAdd={onAddToCart}
              onRemove={onRemoveFromCart}
            />
          ))}
        </div>
      )}

      <FloatingCartButton
        itemCount={totalCount}
        totalAmount={totalAmount}
        onClick={onOpenCart}
      />
    </div>
  );
};

export default HomePage;
