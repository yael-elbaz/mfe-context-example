/** פירור אחד בשורת הניווט — MFE מוסיף פירורים דרך useBreadcrumb מ-'shell/breadcrumbStore' */
export interface Crumb {
  label: string;
  /** נתיב מלא (כולל search). בלי to — הפירור לא לחיץ */
  to?: string;
}
