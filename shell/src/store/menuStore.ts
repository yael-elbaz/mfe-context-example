import { create } from 'zustand';
import { fetchMenuItems, type MenuItem } from '../services/menuService';

interface MenuState {
  items: MenuItem[];
  loaded: boolean;
  /** טוען את התפריט פעם אחת — SideNav וה-Breadcrumbs קוראים מאותו מקור */
  load: () => Promise<void>;
}

let inflight: Promise<void> | null = null;

export const useMenuStore = create<MenuState>((set, get) => ({
  items: [],
  loaded: false,
  load: () => {
    if (get().loaded) return Promise.resolve();
    inflight ??= fetchMenuItems()
      .then((items) => set({ items, loaded: true }))
      .finally(() => { inflight = null; });
    return inflight;
  },
}));

export const useMenuItems = () => useMenuStore((s) => s.items);
