import { useEffect } from 'react';
import { create } from 'zustand';
import type { Crumb } from '@org/shared-types';

// ההגדרה היחידה של Crumb — בחבילה. re-export כדי שמי שמייבא מה-store ימשיך לעבוד
export type { Crumb };

interface BreadcrumbState {
  /** פירורים שה-MFE הפעיל הוסיף אחרי פירורי ה-route */
  extra: Crumb[];
  setExtra: (crumbs: Crumb[]) => void;
}

export const useBreadcrumbStore = create<BreadcrumbState>((set) => ({
  extra: [],
  setExtra: (extra) => set({ extra }),
}));

/**
 * ה-MFE קורא לזה כדי להוסיף פירורים משלו (מסכים / שלבים שה-shell לא מכיר).
 * הפירורים מוצגים כל עוד הרכיב mounted ומתנקים ב-unmount.
 */
export function useBreadcrumb(crumbs: Crumb[]): void {
  const key = JSON.stringify(crumbs);
  useEffect(() => {
    useBreadcrumbStore.getState().setExtra(JSON.parse(key) as Crumb[]);
    return () => useBreadcrumbStore.getState().setExtra([]);
  }, [key]);
}
