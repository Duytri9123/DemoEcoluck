import type { Store, MenuItem } from '../types';
import { MOCK_STORES, MOCK_MENU_ITEMS } from '../data/mockData';
import { delay } from '../utils/helpers';

export const storeService = {
  async getStores(): Promise<Store[]> {
    await delay();
    return [...MOCK_STORES];
  },

  async getStoreById(storeId: string): Promise<Store | null> {
    await delay();
    return MOCK_STORES.find((s) => s.id === storeId) ?? null;
  },

  async getMenuItems(storeId: string): Promise<MenuItem[]> {
    await delay();
    return MOCK_MENU_ITEMS.filter((m) => m.storeId === storeId);
  },

  async getMenuItemById(itemId: string): Promise<MenuItem | null> {
    await delay();
    return MOCK_MENU_ITEMS.find((m) => m.id === itemId) ?? null;
  },

  async getMenuByCategory(storeId: string, category: string): Promise<MenuItem[]> {
    await delay();
    return MOCK_MENU_ITEMS.filter(
      (m) => m.storeId === storeId && m.category.toLowerCase() === category.toLowerCase()
    );
  },

  async searchStores(query: string): Promise<Store[]> {
    await delay();
    if (!query.trim()) return [...MOCK_STORES];
    const q = query.toLowerCase();
    return MOCK_STORES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.categories.some((c) => c.toLowerCase().includes(q))
    );
  },
};
