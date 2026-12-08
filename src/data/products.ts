import type { CategoryId } from './categories';

import cableSweaterImg from '../assets/images/prod_cable_sweater_1796736521264.jpg';
import camelCardiganImg from '../assets/images/prod_camel_cardigan_1796736520824.jpg';
import trenchCoatImg from '../assets/images/prod_trench_coat_1796736522250.jpg';
import tweedJacketImg from '../assets/images/prod_tweed_jacket_1796736522517.jpg';
import knitSetImg from '../assets/images/prod_knit_casual_set_1796736523811.jpg';
import poplinShirtImg from '../assets/images/prod_poplin_shirt_1796736539202.jpg';
import satinDressImg from '../assets/images/prod_satin_dress_1796736539398.jpg';
import velvetBlazerImg from '../assets/images/prod_velvet_blazer_1796736539806.jpg';
import ribbedTurtleneckImg from '../assets/images/prod_ribbed_turtleneck_1796736538577.jpg';
import beretScarfSetImg from '../assets/images/prod_beret_scarf_set_1796736538363.jpg';
import miniBagImg from '../assets/images/prod_mini_bag_1796736539478.jpg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'tavos-cable-knit-sweater',
    title: 'پلیور بافت گیس‌باف وارداتی طاووس مدل Luna',
    englishModel: 'Tavos Luna Cable Knit',
    brandName: 'Tavos',
    categoryId: 'knitwear',
    categoryLabel: 'لباس‌های بافت',
    image: cableSweaterImg,
    gallery: [cableSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پلیور بافت وارداتی با نقش گیس‌باف برجسته، یقه گرد خوش‌فرم و نخ لطیف مناسب پاییز و زمستان.',
    fullDescription:
      'این پلیور نمونه برای نمایش انتخاب رنگ و سایز پوشاک بافت در فروشگاه طاووس طراحی شده است. بافت متراکم و در عین حال لطیف آن، گرمای متعادلی برای روزهای خنک ایجاد می‌کند و به‌راحتی با شلوار پارچه‌ای یا جین ست می‌شود.',
    variants: [
      {
        id: 'luna-burgundy-free',
        label: 'زرشکی شرابی · سایز فری (۳۶ تا ۴۲)',
        colorName: 'زرشکی شرابی',
        colorHex: '#6E1627',
        optionGroupLabel: 'سایز',
        optionValue: 'فری سایز (۳۶ تا ۴۲)',
        price: 1890000,
        originalPrice: 2250000,
        stock: 9,
        image: cableSweaterImg,
      },
      {
        id: 'luna-cream-sm',
        label: 'کرم استخوانی · سایز S/M',
        colorName: 'کرم استخوانی',
        colorHex: '#EAE0D2',
        optionGroupLabel: 'سایز',
        optionValue: 'S/M (۳۶ تا ۳۸)',
        price: 1890000,
        originalPrice: 2250000,
        stock: 5,
        image: cableSweaterImg,
      },
      {
        id: 'luna-olive-ml',
        label: 'زیتونی تیره · سایز M/L',
        colorName: 'زیتونی تیره',
        colorHex: '#4E5A42',
        optionGroupLabel: 'سایز',
        optionValue: 'M/L (۴۰ تا ۴۲)',
        price: 1950000,
        stock: 0,
        image: cableSweaterImg,
      },
    ],
    specs: [
      { label: 'جنس و بافت (نمونه)', value: 'بافت نخ اکریلیک لطیف و الیاف گرم ضدحساسیت' },
      { label: 'مدل یقه و آستین', value: 'یقه گرد کشباف با آستین بلند و سرآستین دنده‌ای' },
      { label: 'قد لباس', value: 'حدود ۶۰ سانتی‌متر' },
      { label: 'تن‌خور', value: 'آزاد و متناسب برای استایل کژوال و لایه‌پوشی' },
      { label: 'راهنمای شست‌وشو', value: 'شست‌وشو با آب سرد (حداکثر ۳۰ درجه) و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'فری‌سایز این مدل برای چه بازه‌ای مناسب است؟',
        answer:
          'در اطلاعات نمایشی این محصول، سایز فری برای سایزهای ۳۶ تا ۴۲ با تن‌خور نرمال تا کمی آزاد در نظر گرفته شده است.',
      },
      {
        question: 'آیا بافت لباس پس از شست‌وشو تغییر شکل می‌دهد؟',
        answer:
          'با شست‌وشوی ملایم و خشک‌کردن به‌صورت افقی (بدون آویزان کردن)، فرم بافت حفظ می‌شود.',
      },
    ],
  },
  {
    id: 'tavos-cashmere-cardigan',
    title: 'کاردیگان بافت دکمه‌دار دخترانه طاووس مدل Mila',
    englishModel: 'Tavos Mila Cardigan',
    brandName: 'Tavos',
    categoryId: 'knitwear',
    categoryLabel: 'لباس‌های بافت',
    image: camelCardiganImg,
    gallery: [camelCardiganImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ژاکت بافت یقه هفت با دکمه‌های طرح لاک‌پشتی، بافت نرم و مناسب استایل لایه‌ای روزمره.',
    fullDescription:
      'کاردیگان Mila با رنگ گرم شتری و یقه هفت متعادل، گزینه‌ای کاربردی برای ست شدن روی شومیز سفید، تاپ نخی یا یقه‌اسکی است و در فصول معتدل و سرد کاربرد دارد.',
    variants: [
      {
        id: 'mila-camel-sm',
        label: 'شتری کاراملی · سایز S/M',
        colorName: 'شتری کاراملی',
        colorHex: '#B58B5E',
        optionGroupLabel: 'سایز',
        optionValue: 'S/M (۳۶ تا ۳۸)',
        price: 1650000,
        originalPrice: 1920000,
        stock: 11,
        image: camelCardiganImg,
      },
      {
        id: 'mila-espresso-ml',
        label: 'شکلاتی تیره · سایز M/L',
        colorName: 'شکلاتی تیره',
        colorHex: '#432B24',
        optionGroupLabel: 'سایز',
        optionValue: 'M/L (۴۰ تا ۴۲)',
        price: 1690000,
        stock: 6,
        image: camelCardiganImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'بافت نرم ترکیب ویسکوز و الیاف کشمیری لطیف' },
      { label: 'نحوه بسته‌شدن', value: '۴ دکمه جلو طرح لاک‌پشتی' },
      { label: 'قد لباس', value: 'حدود ۵۸ سانتی‌متر' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و بهار' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌های کاردیگان باز و بسته می‌شوند؟',
        answer: 'بله، تمام دکمه‌ها کاربردی هستند و امکان پوشیدن به حالت باز یا بسته وجود دارد.',
      },
    ],
  },
  {
    id: 'tavos-trench-coat',
    title: 'ترنچ‌کت کلاسیک وارداتی طاووس مدل Celine کمربنددار',
    englishModel: 'Tavos Celine Trench',
    brandName: 'Tavos',
    categoryId: 'seasonal',
    categoryLabel: 'پوشاک فصلی و کت',
    image: trenchCoatImg,
    gallery: [trenchCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ترنچ‌کت دو ردیفه با پارچه گاباردین آسترکشی‌شده، کمربند هم‌رنگ و برش کلاسیک.',
    fullDescription:
      'ترنچ‌کت Celine برای علاقه‌مندان به استایل کلاسیک و شهری طراحی شده است. یقه انگلیسی، سردوشی‌های ظریف و مچ‌بند دکمه‌دار، ظاهری منظم و شیک برای روزهای بارانی و خنک ایجاد می‌کنند.',
    variants: [
      {
        id: 'celine-sand-36',
        label: 'بژ شنی · سایز ۳۶',
        colorName: 'بژ شنی',
        colorHex: '#C7AE8F',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 4250000,
        originalPrice: 4850000,
        stock: 7,
        image: trenchCoatImg,
      },
      {
        id: 'celine-sand-38',
        label: 'بژ شنی · سایز ۳۸',
        colorName: 'بژ شنی',
        colorHex: '#C7AE8F',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 4250000,
        originalPrice: 4850000,
        stock: 9,
        image: trenchCoatImg,
      },
      {
        id: 'celine-camel-40',
        label: 'کاراملی تیره · سایز ۴۰',
        colorName: 'کاراملی تیره',
        colorHex: '#9C734B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 4390000,
        stock: 4,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'گاباردین پنبه‌ای ضدچروک با آستر داخلی کامل' },
      { label: 'قد ترنچ‌کت', value: 'حدود ۹۲ سانتی‌متر (روی زانو)' },
      { label: 'اقلام همراه', value: 'کمربند پارچه‌ای با سگک' },
      { label: 'مناسب برای', value: 'استایل روزمره شیک، اداری و سفر در پاییز و بهار' },
    ],
    faqs: [
      {
        question: 'آیا زیر ترنچ‌کت جای پوشیدن پلیور وجود دارد؟',
        answer:
          'برش آستین و سرشانه به‌صورت استاندارد کمی آزاد طراحی شده تا برای پوشیدن روی بافت نازک و متوسط راحت باشد.',
      },
    ],
  },
  {
    id: 'tavos-tweed-jacket',
    title: 'کت کوتاه توئید وارداتی طاووس مدل Paris با دکمه مرواریدی',
    englishModel: 'Tavos Paris Tweed',
    brandName: 'Tavos',
    categoryId: 'seasonal',
    categoryLabel: 'پوشاک فصلی و کت',
    image: tweedJacketImg,
    gallery: [tweedJacketImg],
    hasVariants: true,
    bestSellerRank: 4,
    shortDescription:
      'کت کوتاه پاریسی با بافت توئید کرم و نخ طلایی ملایم، یقه گرد و دکمه‌های مرواریدی.',
    fullDescription:
      'کت Paris با الهام از طراحی‌های کلاسیک اروپایی، بافت ظریف توئید را با دکمه‌های مرواریدی ترکیب کرده است. هم همراه با دامن میدی و هم با شلوار جین راسته استایلی متمایز می‌سازد.',
    variants: [
      {
        id: 'paris-ivory-38',
        label: 'کرم شیری · سایز ۳۸',
        colorName: 'کرم شیری',
        colorHex: '#E5DDD0',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3180000,
        originalPrice: 3550000,
        stock: 6,
        image: tweedJacketImg,
      },
      {
        id: 'paris-wine-40',
        label: 'زرشکی تیره · سایز ۴۰',
        colorName: 'زرشکی تیره',
        colorHex: '#5B0E1D',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3250000,
        stock: 3,
        image: tweedJacketImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پارچه توئید بافته‌شده با آستر ساتن لطیف' },
      { label: 'قد کت', value: 'حدود ۵۴ سانتی‌متر' },
      { label: 'جزئیات', value: '۴ دکمه مرواریدی جلو و ۳ دکمه ظریف روی سرآستین' },
      { label: 'نحوه نگهداری', value: 'خشکشویی ملایم برای حفظ بافت توئید پیشنهاد می‌شود' },
    ],
    faqs: [],
  },
  {
    id: 'tavos-casual-knit-set',
    title: 'ست دوتکه بافت کبریتی کژوال طاووس مدل Cozy',
    englishModel: 'Tavos Cozy Knit Set',
    brandName: 'Tavos',
    categoryId: 'casual',
    categoryLabel: 'استایل شیک و کژوال',
    image: knitSetImg,
    gallery: [knitSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ست بلوز بافت ریلکس و شلوار دم‌پاگشاد هماهنگ در رنگ قهوه‌ای موکا؛ راحت و ترند.',
    fullDescription:
      'ست Cozy ترکیبی آماده برای روزهایی است که هم‌زمان به راحتی و آراستگی اهمیت می‌دهید. کشباف کمر بنددار شلوار و سرشانه افتاده بلوز، فرمی امروزی و دخترانه ایجاد می‌کند.',
    variants: [
      {
        id: 'cozy-mocha-sm',
        label: 'قهوه‌ای موکا · سایز S/M',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#7A5C4E',
        optionGroupLabel: 'سایز ست',
        optionValue: 'S/M (۳۶ تا ۳۸)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 10,
        image: knitSetImg,
      },
      {
        id: 'cozy-taupe-ml',
        label: 'طوسی گرم · سایز M/L',
        colorName: 'طوسی گرم',
        colorHex: '#8D8684',
        optionGroupLabel: 'سایز ست',
        optionValue: 'M/L (۴۰ تا ۴۲)',
        price: 2680000,
        stock: 5,
        image: knitSetImg,
      },
    ],
    specs: [
      { label: 'تعداد تکه', value: '۲ تکه (بلوز بافت + شلوار دم‌پاگشاد)' },
      { label: 'جنس (نمونه)', value: 'بافت کبریتی کشسان با نرمی بالا' },
      { label: 'قد شلوار', value: 'حدود ۱۰۲ سانتی‌متر با کمر کش و بند تنظیم' },
      { label: 'استایل', value: 'کژوال روزمره، سفر و دورهمی دوستانه' },
    ],
    faqs: [
      {
        question: 'آیا بلوز و شلوار قابلیت استفاده جداگانه دارند؟',
        answer: 'بله، هر دو تکه به‌سادگی با کت، بارانی یا سایر آیتم‌های کمد شما ست می‌شوند.',
      },
    ],
  },
  {
    id: 'tavos-poplin-shirt',
    title: 'شومیز پاپلین اورسایز دخترانه طاووس مدل Clara',
    englishModel: 'Tavos Clara Poplin Shirt',
    brandName: 'Tavos',
    categoryId: 'casual',
    categoryLabel: 'استایل شیک و کژوال',
    image: poplinShirtImg,
    gallery: [poplinShirtImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شومیز نخی پاپلین با برش آزاد، سرآستین پهن و دکمه‌های صدفی مناسب تمام فصول.',
    fullDescription:
      'شومیز Clara از پارچه پاپلین با ایستایی تمیز دوخته شده و پایه‌ای همیشگی برای استایل‌های اسمارت‌کژوال یا لایه‌پوشی زیر کاردیگان و پلیور است.',
    variants: [
      {
        id: 'clara-ivory-sm',
        label: 'سفید صدفی · سایز S/M',
        colorName: 'سفید صدفی',
        colorHex: '#F3EFE9',
        optionGroupLabel: 'سایز',
        optionValue: 'S/M (۳۶ تا ۴۰)',
        price: 1380000,
        originalPrice: 1580000,
        stock: 14,
        image: poplinShirtImg,
      },
      {
        id: 'clara-blue-ml',
        label: 'آبی پودری · سایز M/L',
        colorName: 'آبی پودری',
        colorHex: '#9EB6C9',
        optionGroupLabel: 'سایز',
        optionValue: 'M/L (۴۰ تا ۴۴)',
        price: 1380000,
        stock: 8,
        image: poplinShirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین پنبه‌ای تنفس‌پذیر' },
      { label: 'فرم لباس', value: 'اورسایز متعادل با سرآستین دکمه‌دار پهن' },
      { label: 'قد شومیز', value: 'حدود ۷۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'tavos-satin-midi-dress',
    title: 'پیراهن میدی ساتن کمرگره‌ای طاووس مدل Aura',
    englishModel: 'Tavos Aura Satin Dress',
    brandName: 'Tavos',
    categoryId: 'special',
    categoryLabel: 'مدل‌های خاص و مجلسی',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پیراهن میدی ساتن ابریشم‌مانند با یقه هفت چپ‌وراست، آستین بلند و بند کمر تنظیم‌پذیر.',
    fullDescription:
      'پیراهن Aura با درخشش ملایم ساتن زرشکی و دامن کلوش سبک، استایلی زنانه و باوقار برای مهمانی‌های عصر و مجالس ایجاد می‌کند و با کفش پاشنه‌دار یا نیم‌بوت به‌خوبی هماهنگ می‌شود.',
    variants: [
      {
        id: 'aura-burgundy-36',
        label: 'زرشکی سلطنتی · سایز ۳۶',
        colorName: 'زرشکی سلطنتی',
        colorHex: '#6E1627',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 3490000,
        originalPrice: 3950000,
        stock: 5,
        image: satinDressImg,
      },
      {
        id: 'aura-burgundy-38',
        label: 'زرشکی سلطنتی · سایز ۳۸',
        colorName: 'زرشکی سلطنتی',
        colorHex: '#6E1627',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3490000,
        originalPrice: 3950000,
        stock: 7,
        image: satinDressImg,
      },
      {
        id: 'aura-noir-38',
        label: 'مشکی شب · سایز ۳۸',
        colorName: 'مشکی شب',
        colorHex: '#1D1819',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3490000,
        stock: 4,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات‌درخشان ریزش‌دار با آستر نیمه' },
      { label: 'قد پیراهن', value: 'میدی (حدود ۱۱۸ سانتی‌متر)' },
      { label: 'مدل کمر', value: 'چپ‌وراست همراه با کمربند گره‌ای هم‌رنگ' },
    ],
    faqs: [
      {
        question: 'آیا سایز کمر این پیراهن قابل تنظیم است؟',
        answer: 'بله، به دلیل مدل چپ‌وراست و بند کمربند، بخش کمر با فرم بدن تنظیم می‌شود.',
      },
    ],
  },
  {
    id: 'tavos-velvet-blazer',
    title: 'کت تک مخمل مجلسی زنانه طاووس مدل Velvet Noir',
    englishModel: 'Tavos Velvet Noir Blazer',
    brandName: 'Tavos',
    categoryId: 'special',
    categoryLabel: 'مدل‌های خاص و مجلسی',
    image: velvetBlazerImg,
    gallery: [velvetBlazerImg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کت تک خوش‌دوخت از مخمل کبریتی‌نرم با یقه ساتن، تک‌دکمه و جیب‌های فیلتابی.',
    fullDescription:
      'Velvet Noir انتخابی شاخص برای تکمیل استایل‌های شب و نیمه‌رسمی است. ترکیب بافت عمیق مخمل با یقه براق ساتن، جلوه‌ای لوکس روی شومیز سفید یا پیراهن ساده می‌سازد.',
    variants: [
      {
        id: 'velvet-black-38',
        label: 'مشکی مخملی · سایز ۳۸',
        colorName: 'مشکی مخملی',
        colorHex: '#1E191B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3750000,
        stock: 6,
        image: velvetBlazerImg,
      },
      {
        id: 'velvet-emerald-40',
        label: 'سبز یشمی · سایز ۴۰',
        colorName: 'سبز یشمی',
        colorHex: '#2E473B',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3750000,
        stock: 3,
        image: velvetBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'مخمل نرم وارداتی با خرج‌کار یقه ساتن' },
      { label: 'قد کت', value: 'حدود ۶۸ سانتی‌متر' },
      { label: 'بسته‌شدن', value: 'تک‌دکمه روکش‌دار' },
    ],
    faqs: [],
  },
  {
    id: 'tavos-turtleneck-ribbed',
    title: 'یقه‌اسکی بافت کبریتی جذب طاووس مدل Basic Chic',
    englishModel: 'Tavos Ribbed Turtleneck',
    brandName: 'Tavos',
    categoryId: 'knitwear',
    categoryLabel: 'لباس‌های بافت',
    image: ribbedTurtleneckImg,
    gallery: [ribbedTurtleneckImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'یقه‌اسکی لطیف و کشسان کرم وانیلی؛ آیتم پایه برای زیر کت، پالتو و ترنچ‌کت.',
    fullDescription:
      'یقه‌اسکی Basic Chic با بافت ریز کبریتی و کشسانی بالا، بدون ایجاد حجم اضافه به‌خوبی زیر کت توئید، ترنچ‌کت و بلیزر قرار می‌گیرد.',
    variants: [
      {
        id: 'turtleneck-cream-std',
        label: 'کرم وانیلی · فری سایز کشسان (۳۶ تا ۴۲)',
        colorName: 'کرم وانیلی',
        colorHex: '#EFE6D8',
        optionGroupLabel: 'سایز',
        optionValue: 'فری سایز کشسان (۳۶ تا ۴۲)',
        price: 1120000,
        originalPrice: 1320000,
        stock: 18,
        image: ribbedTurtleneckImg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'بافت کبریتی ریز ویسکوز و پلی‌آمید کشسان' },
      { label: 'یقه', value: 'یقه‌اسکی برگردان نرم' },
      { label: 'کاربرد', value: 'آیتم پایه لایه‌پوشی پاییز و زمستان' },
    ],
    faqs: [],
  },
  {
    id: 'tavos-wool-beret-scarf',
    title: 'ست شال بافت لطیف و کلاه برت فرانسوی طاووس',
    englishModel: 'Tavos Camel Scarf & Beret',
    brandName: 'Tavos',
    categoryId: 'accessories',
    categoryLabel: 'شال، کیف و اکسسوری',
    image: beretScarfSetImg,
    gallery: [beretScarfSetImg],
    hasVariants: false,
    shortDescription:
      'ست شال ریشه‌دار پاییزی و کلاه برت هم‌رنگ در تناژ شتری گرم برای تکمیل استایل.',
    fullDescription:
      'این ست دوتکه اکسسوری با بافت لطیف و رنگ گرم شتری، تکمیل‌کننده طبیعی ترنچ‌کت، پالتو و پلیورهای رنگ تیره یا روشن شماست.',
    variants: [
      {
        id: 'beret-scarf-camel',
        label: 'شتری گرم · تک‌سایز',
        colorName: 'شتری گرم',
        colorHex: '#B58B5E',
        optionGroupLabel: 'مشخصات ست',
        optionValue: 'شال ۱۸۰×۴۰ سانتی‌متر + برت فری سایز',
        price: 980000,
        originalPrice: 1180000,
        stock: 15,
        image: beretScarfSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: '۱ عدد شال ریشه‌دار + ۱ عدد کلاه برت' },
      { label: 'جنس (نمونه)', value: 'الیاف پشمی لطیف با لمس کشمیری' },
      { label: 'رنگ', value: 'شتری گرم (Camel)' },
    ],
    faqs: [],
  },
  {
    id: 'tavos-mini-shoulder-bag',
    title: 'کیف دوشی مینی ساختاریافته طاووس مدل Vienna',
    englishModel: 'Tavos Vienna Mini Bag',
    brandName: 'Tavos',
    categoryId: 'accessories',
    categoryLabel: 'شال، کیف و اکسسوری',
    image: miniBagImg,
    gallery: [miniBagImg],
    hasVariants: true,
    shortDescription:
      'کیف دستی و دوشی مینی با قفل فلزی برنجی آنتیک و بند بلند قابل تنظیم.',
    fullDescription:
      'کیف Vienna با فرم مستطیلی کلاسیک و رنگ قهوه‌ای اسپرسو، جای کافی برای گوشی، کیف پول کوچک و کلید دارد و هم به‌صورت دستی و هم دوشی استفاده می‌شود.',
    variants: [
      {
        id: 'vienna-espresso',
        label: 'قهوه‌ای اسپرسو · سایز مینی',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3B231E',
        optionGroupLabel: 'نوع بند',
        optionValue: 'دسته کوتاه + بند دوشی قابل تنظیم',
        price: 1790000,
        originalPrice: 2050000,
        stock: 9,
        image: miniBagImg,
      },
      {
        id: 'vienna-cream',
        label: 'کرم شیری · سایز مینی',
        colorName: 'کرم شیری',
        colorHex: '#E8DFD3',
        optionGroupLabel: 'نوع بند',
        optionValue: 'دسته کوتاه + بند دوشی قابل تنظیم',
        price: 1790000,
        stock: 4,
        image: miniBagImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی باکیفیت با بافت مات' },
      { label: 'ابعاد تقریبی', value: '۲۱ × ۱۵ × ۸ سانتی‌متر' },
      { label: 'یراق‌آلات', value: 'فلز برنجی آنتیک مات' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
