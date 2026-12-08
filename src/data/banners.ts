import type { CategoryId } from './categories';

import heroKnitwearImg from '../assets/images/hero_tavos_knitwear_1796736520717.jpg';
import heroSeasonalImg from '../assets/images/hero_tavos_seasonal_1796736539119.jpg';
import heroCasualImg from '../assets/images/hero_tavos_casual_1796736557177.jpg';

import cableSweaterImg from '../assets/images/prod_cable_sweater_1796736521264.jpg';
import trenchCoatImg from '../assets/images/prod_trench_coat_1796736522250.jpg';
import satinDressImg from '../assets/images/prod_satin_dress_1796736539398.jpg';
import knitSetImg from '../assets/images/prod_knit_casual_set_1796736523811.jpg';
import miniBagImg from '../assets/images/prod_mini_bag_1796736539478.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleHighlightTag {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-knitwear',
    eyebrow: 'کالکشن پاییز و زمستان طاووس',
    title: 'ظرافت بافت‌های وارداتی',
    subtitle:
      'پلیورها و کاردیگان‌های لطیف با رنگ‌های گرم فصلی و دوخت تمیز — استایل خاص، به ظرافتِ تو',
    ctaLabel: 'مشاهده پلیور Luna',
    targetProductId: 'tavos-cable-knit-sweater',
    image: heroKnitwearImg,
    gradientBg: 'from-[#241418] via-[#3a1620] to-[#2d211a]',
  },
  {
    id: 'slide-special',
    eyebrow: 'مدل‌های خاص و مجلسی',
    title: 'درخشش با ساتن و مخمل',
    subtitle:
      'پیراهن‌های میدی و کت‌های تک مجلسی با برش مدرن برای مهمانی‌ها و استایل‌های رسمی متفاوت',
    ctaLabel: 'بررسی مدل‌های خاص',
    targetProductId: 'tavos-satin-midi-dress',
    image: heroSeasonalImg,
    gradientBg: 'from-[#1f1215] via-[#4a121f] to-[#291b18]',
  },
  {
    id: 'slide-seasonal',
    eyebrow: 'پوشاک فصلی و کژوال شیک',
    title: 'لایه‌پوشی گرم و امروزی',
    subtitle:
      'ترنچ‌کت‌های کلاسیک، پالتوهای فصلی و ست‌های راحت برای روزهای خنک شهر و سفر',
    ctaLabel: 'مشاهده پوشاک فصلی',
    targetCategory: 'seasonal',
    image: heroCasualImg,
    gradientBg: 'from-[#221918] via-[#383d2e] to-[#241418]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-knitwear',
    tag: 'بافت‌های ترند',
    title: 'پلیور و کاردیگان',
    subtitle: 'نخ لطیف و تن‌خور شیک',
    categoryId: 'knitwear',
    image: cableSweaterImg,
    surfaceGradient: 'from-[#2d1319] via-[#541422] to-[#3a1f1d]',
  },
  {
    id: 'quad-seasonal',
    tag: 'استایل فصلی',
    title: 'ترنچ‌کت و کت توئید',
    subtitle: 'طراحی کلاسیک وارداتی',
    categoryId: 'seasonal',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#29201b] via-[#594230] to-[#2b261f]',
  },
  {
    id: 'quad-casual',
    tag: 'کژوال روزمره',
    title: 'ست‌های راحت و شومیز',
    subtitle: 'مناسب استایل دانشگاه و روزانه',
    categoryId: 'casual',
    image: knitSetImg,
    surfaceGradient: 'from-[#262920] via-[#414a37] to-[#241c1a]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'کیف، شال و برت',
    subtitle: 'جزئیات ظریف و هماهنگ',
    categoryId: 'accessories',
    image: miniBagImg,
    surfaceGradient: 'from-[#241418] via-[#3f2529] to-[#4b382a]',
  },
];

export const STYLE_COLLECTION_ROW_1: StyleHighlightTag[] = [
  { id: 'c-knit', name: 'Soft Knitwear', subtitle: 'بافت‌های گیس‌باف و کشمیرمانند' },
  { id: 'c-french', name: 'Parisian Chic', subtitle: 'کت‌های توئید و کلاه برت' },
  { id: 'c-autumn', name: 'Autumn Layers', subtitle: 'ترنچ‌کت و بارانی کلاسیک' },
  { id: 'c-cozy', name: 'Cozy Casual', subtitle: 'ست‌های بافت دوتکه روزمره' },
  { id: 'c-evening', name: 'Evening Satin', subtitle: 'پیراهن‌های میدی و مخمل' },
  { id: 'c-minimal', name: 'Clean Basics', subtitle: 'شومیز پاپلین و یقه‌اسکی' },
];

export const STYLE_COLLECTION_ROW_2: StyleHighlightTag[] = [
  { id: 'c-burgundy', name: 'Wine & Burgundy', subtitle: 'طیف رنگ‌های شرابی و گرم' },
  { id: 'c-camel', name: 'Camel & Ivory', subtitle: 'تناژ شتری، بژ و کرم وانیلی' },
  { id: 'c-olive', name: 'Sage & Olive', subtitle: 'سبز زیتونی و رنگ‌های طبیعی' },
  { id: 'c-girly', name: 'Youthful Trend', subtitle: 'استایل‌های دخترانه امروزی' },
  { id: 'c-leather', name: 'Mini Bags', subtitle: 'کیف‌های دوشی و اکسسوری' },
  { id: 'c-layer', name: 'Smart Layering', subtitle: 'ترکیب‌های چهارفصل و پاییزی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-knit',
    title: 'لباس‌های بافت وارداتی',
    subtitle: 'پلیور، کاردیگان و یقه‌اسکی با بافت لطیف و فرم‌دهی تمیز',
    categoryId: 'knitwear',
    image: cableSweaterImg,
  },
  {
    id: 'spot-special',
    title: 'مدل‌های خاص و مهمانی',
    subtitle: 'پیراهن‌های ساتن میدی و کت‌های مخمل برای استایل متمایز',
    categoryId: 'special',
    image: satinDressImg,
  },
];
