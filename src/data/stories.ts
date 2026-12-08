import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'knit'
  | 'coat'
  | 'dress'
  | 'bag'
  | 'scarf'
  | 'shirt'
  | 'sparkles'
  | 'palette';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cable-knit',
    title: 'بافت پاییزی',
    icon: 'knit',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پلیور گیس‌باف وارداتی Luna',
        caption: 'بافت ضخیم و خوش‌فرم در رنگ‌های زرشکی شرابی و کرم استخوانی برای روزهای خنک.',
        accentLabel: 'کالکشن بافت',
        targetProductId: 'tavos-cable-knit-sweater',
        gradientClass: 'from-[#241418] via-[#540f1c] to-[#2c1a1d]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ و بررسی وضعیت موجودی',
        caption: 'پیش از افزودن به سبد خرید، رنگ و سایز مورد نظر خود را در صفحه محصول انتخاب کنید.',
        accentLabel: 'انتخاب استایل',
        targetProductId: 'tavos-cable-knit-sweater',
        gradientClass: 'from-[#2a171c] via-[#3e221b] to-[#241418]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ‌کت شیک',
    icon: 'coat',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ترنچ‌کت کلاسیک Celine با کمربند',
        caption: 'دوخت تمیز گاباردین با تن‌خور استاندارد، مناسب استایل رسمی و کژوال پاییزی.',
        accentLabel: 'پوشاک فصلی',
        targetProductId: 'tavos-trench-coat',
        gradientClass: 'from-[#28201a] via-[#5c4330] to-[#241816]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگان دخترانه',
    icon: 'palette',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کاردیگان دکمه‌دار Mila',
        caption: 'بافت ظریف با دکمه‌های طرح لاک‌پشتی؛ به‌راحتی روی شومیز یا تیشرت ست می‌شود.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'tavos-cashmere-cardigan',
        gradientClass: 'from-[#291d19] via-[#684a33] to-[#241418]',
      },
    ],
  },
  {
    id: 'story-satin',
    title: 'پیراهن ساتن',
    icon: 'dress',
    badge: 'خاص',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پیراهن میدی ساتن Aura',
        caption: 'درخشش ملایم ساتن، کمر گره‌ای تنظیم‌پذیر و استین بلند برای مهمانی‌های شیک.',
        accentLabel: 'مدل‌های خاص',
        targetProductId: 'tavos-satin-midi-dress',
        gradientClass: 'from-[#261117] via-[#6e1627] to-[#1e1416]',
      },
    ],
  },
  {
    id: 'story-cozy-set',
    title: 'ست کژوال',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست دوتکه بافت کبریتی Cozy',
        caption: 'ترکیب راحت بلوز بافت آزاد و شلوار دم‌پاگشاد هماهنگ برای استایل کژوال امروزی.',
        accentLabel: 'راحت و شیک',
        targetProductId: 'tavos-casual-knit-set',
        gradientClass: 'from-[#271e1a] via-[#4c3930] to-[#241418]',
      },
    ],
  },
  {
    id: 'story-tweed',
    title: 'کت توئید',
    icon: 'shirt',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کت کوتاه توئید Paris با دکمه مرواریدی',
        caption: 'الهام‌گرفته از استایل پاریسی؛ گزینه‌ای متفاوت برای قرارهای دوستانه و رسمی.',
        accentLabel: 'ترند فصل',
        targetProductId: 'tavos-tweed-jacket',
        gradientClass: 'from-[#282420] via-[#4e463e] to-[#241418]',
      },
    ],
  },
  {
    id: 'story-accessories',
    title: 'شال و برت',
    icon: 'scarf',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست شال ریشه‌دار و کلاه برت فرانسوی',
        caption: 'رنگ شتری گرم و بافت لطیف برای تکمیل استایل پاییزی و زمستانی.',
        accentLabel: 'اکسسوری',
        targetProductId: 'tavos-wool-beret-scarf',
        gradientClass: 'from-[#2a1f18] via-[#634832] to-[#241418]',
      },
    ],
  },
  {
    id: 'story-bags',
    title: 'کیف مینی',
    icon: 'bag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف دوشی مینی Vienna',
        caption: 'طراحی ساختاریافته با قفل فلزی برنجی و بند قابل تنظیم.',
        accentLabel: 'جزئیات استایل',
        targetProductId: 'tavos-mini-shoulder-bag',
        gradientClass: 'from-[#241614] via-[#4a2b22] to-[#1e1416]',
      },
    ],
  },
];
