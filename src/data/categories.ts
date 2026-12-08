export type CategoryId =
  | 'all'
  | 'knitwear'
  | 'seasonal'
  | 'casual'
  | 'special'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک وارداتی و اکسسوری‌های منتخب در فروشگاه نمونه طاووس',
  },
  {
    id: 'knitwear',
    title: 'لباس‌های بافت',
    shortTitle: 'بافت',
    description: 'پلیورهای گیس‌باف، کاردیگان‌های لطیف و یقه‌اسکی‌های وارداتی',
  },
  {
    id: 'seasonal',
    title: 'پوشاک فصلی و کت',
    shortTitle: 'فصلی',
    description: 'ترنچ‌کت‌های کلاسیک و کت‌های توئید مناسب پاییز و زمستان',
  },
  {
    id: 'casual',
    title: 'استایل شیک و کژوال',
    shortTitle: 'کژوال',
    description: 'ست‌های دو تکه بافت و شومیزهای پاپلین راحت و روزمره',
  },
  {
    id: 'special',
    title: 'مدل‌های خاص و مجلسی',
    shortTitle: 'خاص',
    description: 'پیراهن‌های میدی ساتن و کت‌های مخمل برای مهمانی و قرارهای خاص',
  },
  {
    id: 'accessories',
    title: 'شال، کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'ست‌های شال و برت پشمی و کیف‌های دوشی مینیمال',
  },
];
