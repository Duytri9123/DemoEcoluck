import { storeService } from '../../services/storeService';
import type { MenuItem } from '../../types';

export const FOOD_IMAGES: Record<string, string> = {
  'item-001':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB5gU6IMfLv_T6MQw030BR0Bsw9pqq-JPJNqgVGd8wEiWlllq3As7lDtKFZA7k9jnenLEi0ZEyJfLFmthwqJNk9k_fRPmeUuX6vNmCpJvXv8f0jMWZDbSSAW6SenrezWcuQy_mdYv1pdZ2g3jCMTytdchiszJVvPDA_StT9SHExGecOriQBoVIlD3xNssHRz4sGZ1dYaf_Y8-zQ8JMXeqVPCVijBTy9jMXqg8--ROj_r5psQbbGxLll2kgNEwUZ7KSeydI6qU5O5JcL',
  'item-002':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAOvRgFO5c5fuDLSKrabMJjPeGrjJLVODYYfyRIUhSICb5jpzjnizvV_wl09H49nne_B_FXb2cz_R3tiQqUMz8sGeekOmuDxSsW6J37im1xy1ulifAZDnyFlu6fCMA8u8MdX19yEIAQLVlPtljmNkN2maWOrPj2niO_8uSpoBluIQmV3SXKCzVZ2CUIcxv8ii2IMTgM9UElNnnRk1n5ISqsuHUevi4ZkLTfiUANJ8ip69-qdU4Ms78IC7tOrctF8_FummR_kgeGFbJp',
  'item-004':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBnrD1j45R8BwzefB1xPbpfyMCk-LpnsGaNZcXbUL3fjIj_urZrnDeUxkdsD-Yw4yfWoRH2jJgMFhnFiUZ4Kz_FCa_geSgklUESl_GC7RyX9g0P7iYKm57R6Qmeymtz9ns-i0AegpiLe7-XY3GlyVxHGcg1tkt4Kg-sbnm9DZbCy0WUYtsaz5zOlhAR3QEyb9qwhw2j7sA3RgSd3ChzqY2vSDWJU2XQVNpUc23QgiziRUEeiAAUsnAg4g1juS5BhDJLNAi40tU3ZSVa',
  'item-005':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB2Pd_bAqZnw78JzjWS1aLJyagKtutpONRsiWbx6jWIo-ZGmRCRQgmw5RjKK4nnAyiooYmScQpRTKuB4uKluSm3qswZsSMurYPwFmx8aYTSI9t5i-GoxoIHCvtk7XDXS1h_jPtvExyFVqP716IPKYjqTruJ23NOQErNkk0HjuOLF6YKn8Pe36Uy6g6_LfJclKGxFR5NPCUbm6pverJlDcVk2rPR8kMbnuk92CcpVq5uWM8t4Ei-rPwDo6_8EQoHjKh1bIRqOg8IA3A9',
};

export const CATEGORIES = ['Tất cả', 'Pizza', 'Gà Rán', 'Đồ Uống', 'Tráng Miệng'];

/** Fetch tất cả menu items từ tất cả stores, lọc chỉ lấy available */
export async function fetchMenuItems(): Promise<MenuItem[]> {
  const [s1, s2] = await Promise.all([
    storeService.getMenuItems('store-001'),
    storeService.getMenuItems('store-002'),
  ]);
  return [...s1, ...s2].filter((m) => m.isAvailable);
}
