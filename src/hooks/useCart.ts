import { useState, useCallback } from 'react';
import type { CartItem, MenuItem } from '../types';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((menuItem: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((ci) => ci.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((ci) =>
          ci.menuItem.id === menuItem.id
            ? { ...ci, quantity: ci.quantity + 1 }
            : ci
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((menuItemId: string) => {
    setItems((prev) => {
      const existing = prev.find((ci) => ci.menuItem.id === menuItemId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((ci) => ci.menuItem.id !== menuItemId);
      }
      return prev.map((ci) =>
        ci.menuItem.id === menuItemId
          ? { ...ci, quantity: ci.quantity - 1 }
          : ci
      );
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalCount = items.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalAmount = items.reduce((sum, ci) => sum + ci.menuItem.price * ci.quantity, 0);

  return { items, totalCount, totalAmount, addItem, removeItem, clearCart };
}
