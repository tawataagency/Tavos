export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'tavos',
  persianName: 'طاووس',
  latinName: 'Tavos',
  domainTitle: 'پوشاک وارداتی زنانه و دخترانه',
  slogan: 'استایل خاص، به ظرافتِ تو',
  description:
    'فروشگاه اینترنتی طاووس (Tavos)؛ مجموعه‌ای گزیده از پوشاک وارداتی زنانه و دخترانه با تمرکز بر لباس‌های بافت، پوشاک فصلی، استایل‌های شیک، کژوال و مدل‌های خاص مطابق ترندهای روز.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی به‌عنوان نمونه نمایش داده می‌شوند.',
  logoUrl: `${BASE}assets/aistudio/787097044_18091124744205936_1092248011263796033_n_00549449.jpg`,
  palette: {
    primary: '#6e1627',
    primaryHover: '#540f1c',
    primarySoft: 'rgba(110, 22, 39, 0.1)',
    secondary: '#4e5a42',
    accent: '#b58b5e',
    background: '#faf8f6',
    surface: '#ffffff',
    surfaceAlt: '#f3efea',
    text: '#1e1416',
    muted: '#6b5e62',
    border: '#e7dfd8',
    dark: '#241418',
    darkElevated: '#321c22',
  },
  searchKeywords: [
    'پلیور بافت',
    'کاردیگان دخترانه',
    'ترنچ‌کت کلاسیک',
    'ست بافت کژوال',
    'پیراهن ساتن',
    'شال و برت',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent', palette.accent);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
