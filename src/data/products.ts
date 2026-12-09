import {
  CategoryTab,
  DeliveryRegionId,
  PriceRangeId,
  Product,
  PromoCode,
  SizeOption,
} from '../types/store';

/**
 * Hero editorial asset generated for the storefront banner.
 */
export const HERO_BANNER_IMAGE = '/src/assets/images/hero_boutique_atelier_1796405906086.jpg';

/**
 * Currency, delivery fees by region, and optional free shipping defaults in Shekels (₪).
 */
export const CURRENCY_SYMBOL = '₪';
export const DEFAULT_STORE_WHATSAPP = '970592401800';
export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_FEE = 20;

export const DEFAULT_PROMO_CODES: PromoCode[] = [
  { code: 'LADIES10', discountPercent: 10 },
];

export const DELIVERY_REGION_LABELS: Record<DeliveryRegionId, string> = {
  'west-bank': 'الضفة الغربية',
  jerusalem: 'القدس وضواحيها',
  'interior-48': 'مناطق الداخل (الـ 48)',
};

export const DEFAULT_DELIVERY_FEES: Record<DeliveryRegionId, number> = {
  'west-bank': 20,
  jerusalem: 30,
  'interior-48': 70,
};

/**
 * Main Palestinian cities & towns examples for delivery.
 */
export const PALESTINIAN_CITIES: string[] = [
  'رام الله',
  'نابلس',
  'الخليل',
  'بيت لحم',
  'جنين',
  'طولكرم',
  'قلقيلية',
  'أريحا',
  'القدس',
  'الناصرة',
  'حيفا',
  'أم الفحم',
];

/**
 * Primary category filter tabs in Arabic.
 */
export const STORE_CATEGORIES: CategoryTab[] = [
  { id: 'all', label: 'الكل' },
  { id: 'dresses', label: 'الفساتين' },
  { id: 'blouses', label: 'البلايز' },
  { id: 'pants', label: 'بناطيل' },
  { id: 'jackets', label: 'جاكيتات' },
];

/**
 * Complete garment sizes from XS to 3XL.
 */
export const FILTER_SIZES: SizeOption[] = [
  'XS',
  'S',
  'M',
  'L',
  'XL',
  'XXL',
  '3XL',
];

/**
 * Preset boutique & standard colors for quick selection in product forms and filters.
 */
export const PRESET_COLORS: { name: string; hex: string; group: string }[] = [
  { name: 'وردي مغبر', hex: '#C59693', group: 'وردي' },
  { name: 'عاجي دافئ', hex: '#EFEAE2', group: 'عاجي' },
  { name: 'بيج رملي', hex: '#C7AF95', group: 'بيج' },
  { name: 'أسود', hex: '#2B2726', group: 'أسود' },
  { name: 'أخضر', hex: '#3D6B52', group: 'أخضر' },
  { name: 'أزرق', hex: '#3B648C', group: 'أزرق' },
  { name: 'كحلي', hex: '#2E3A4D', group: 'كحلي' },
  { name: 'أصفر', hex: '#D9B44A', group: 'أصفر' },
  { name: 'زيتوني', hex: '#8B9682', group: 'زيتوني' },
];

export const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: 'all', label: 'كل الأسعار' },
  { id: 'under-300', label: 'أقل من ٣٠٠ ₪' },
  { id: '300-500', label: '٣٠٠ – ٥٠٠ ₪' },
  { id: 'over-500', label: 'أكثر من ٥٠٠ ₪' },
];

/**
 * Interactive Women's Size Guide measurement rows from XS to 3XL in centimeters (cm).
 */
export interface SizeGuideRow {
  size: SizeOption;
  bustCm: number;
  waistCm: number;
  hipCm: number;
  lengthCm: number;
}

export const SIZE_GUIDE_ROWS: SizeGuideRow[] = [
  { size: 'XS', bustCm: 82, waistCm: 64, hipCm: 90, lengthCm: 112 },
  { size: 'S', bustCm: 86, waistCm: 68, hipCm: 94, lengthCm: 114 },
  { size: 'M', bustCm: 92, waistCm: 74, hipCm: 100, lengthCm: 116 },
  { size: 'L', bustCm: 98, waistCm: 80, hipCm: 106, lengthCm: 118 },
  { size: 'XL', bustCm: 106, waistCm: 88, hipCm: 114, lengthCm: 120 },
  { size: 'XXL', bustCm: 114, waistCm: 96, hipCm: 122, lengthCm: 122 },
  { size: '3XL', bustCm: 122, waistCm: 104, hipCm: 130, lengthCm: 124 },
];

/**
 * Centralized initial product catalog array.
 * Each product includes curated color variants with instant image/illustration previews.
 */
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'dress-silk-rose',
    title: 'فستان ميدي حريري بورد مغبر',
    category: 'dresses',
    categoryLabel: 'الفساتين',
    price: 480,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'فستان ميدي انسيابي مصنوع من الحرير الطبيعي الناعم، يتميز بأكمام منسدلة تمنح حركة أنثوية راقية مع قصة خصر محددة تناسب المناسبات المسائية والنهارية.',
    fabric: 'حرير طبيعي ١٠٠٪',
    colorName: 'وردي مغبر',
    colorHex: '#C59693',
    imageUrl: '/src/assets/images/product_dusty_rose_dress_1796405905933.jpg',
    images: [
      '/src/assets/images/product_dusty_rose_dress_1796405905933.jpg',
      '/src/assets/images/product_champagne_dress_1796405907780.jpg',
      '/src/assets/images/hero_boutique_atelier_1796405906086.jpg',
    ],
    illustrationVariant: 'dress',
    editorialTag: 'وصل حديثاً',
    isNewArrival: true,
    colors: [
      {
        id: 'dusty-rose',
        name: 'وردي مغبر',
        hex: '#C59693',
        colorGroup: 'وردي',
        imageUrl: '/src/assets/images/product_dusty_rose_dress_1796405905933.jpg',
      },
      {
        id: 'champagne',
        name: 'شامبانيا عاجي',
        hex: '#E8DAC8',
        colorGroup: 'عاجي',
        imageUrl: '/src/assets/images/product_champagne_dress_1796405907780.jpg',
      },
      {
        id: 'midnight-black',
        name: 'أسود كلاسيكي',
        hex: '#2B2726',
        colorGroup: 'أسود',
      },
    ],
  },
  {
    id: 'blouse-ivory-linen',
    title: 'بلوزة كتان عاجية بأكمام بليسيه',
    category: 'blouses',
    categoryLabel: 'البلايز',
    price: 260,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    description:
      'بلوزة يومية راقية من الكتان العضوي المسامي بلون عاجي دافئ، مزودة بأزرار من عرق اللؤلؤ وتفاصيل ثنيات ناعمة عند المعصمين.',
    fabric: 'كتان عضوي خالص',
    colorName: 'عاجي دافئ',
    colorHex: '#EFEAE2',
    imageUrl: '/src/assets/images/product_ivory_blouse_1796405906964.jpg',
    illustrationVariant: 'blouse',
    editorialTag: 'قطعة أساسية',
    isBestSeller: true,
    colors: [
      {
        id: 'warm-ivory',
        name: 'عاجي دافئ',
        hex: '#EFEAE2',
        colorGroup: 'عاجي',
        imageUrl: '/src/assets/images/product_ivory_blouse_1796405906964.jpg',
      },
      {
        id: 'blush-rose',
        name: 'وردي ناعم',
        hex: '#DFC5C2',
        colorGroup: 'وردي',
      },
      {
        id: 'sage-olive',
        name: 'زيتوني هادئ',
        hex: '#8B9682',
        colorGroup: 'زيتوني',
      },
    ],
  },
  {
    id: 'pants-oatmeal-wool',
    title: 'بنطال صوف واسع بكسرات أمامية',
    category: 'pants',
    categoryLabel: 'بناطيل',
    price: 340,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    description:
      'بنطال بخصر عالٍ وقصة أرجل واسعة تمنح طولاً وانسيابية، مفصل من مزيج الصوف الناعم بلون الشوفان مع كسرات أمامية دقيقة وجيوب جانبية مخفية.',
    fabric: 'مزيج صوف ناعم',
    colorName: 'شوفان طبيعي',
    colorHex: '#CFC3B4',
    imageUrl: '/src/assets/images/product_oatmeal_trousers_1796405906351.jpg',
    illustrationVariant: 'pants',
    editorialTag: 'الأكثر مبيعاً',
    isBestSeller: true,
    colors: [
      {
        id: 'oatmeal',
        name: 'شوفان طبيعي',
        hex: '#CFC3B4',
        colorGroup: 'بيج',
        imageUrl: '/src/assets/images/product_oatmeal_trousers_1796405906351.jpg',
      },
      {
        id: 'espresso-black',
        name: 'أسود داكن',
        hex: '#2B2726',
        colorGroup: 'أسود',
      },
      {
        id: 'navy',
        name: 'كحلي ليلي',
        hex: '#2E3A4D',
        colorGroup: 'كحلي',
      },
    ],
  },
  {
    id: 'jacket-sand-blazer',
    title: 'بليزر كريب مفصل بأزرار روز جولد',
    category: 'jackets',
    categoryLabel: 'جاكيتات',
    price: 540,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    description:
      'بليزر كلاسيكي بقصة خياطة دقيقة وأكتاف متوازنة من كريب الصوف، مزين بأزرار معدنية بلون الورد الذهبي وبطانة حريرية مريحة.',
    fabric: 'كريب صوف مبطن',
    colorName: 'بيج رملي',
    colorHex: '#C7AF95',
    imageUrl: '/src/assets/images/product_blush_jacket_1796405908232.jpg',
    images: [
      '/src/assets/images/product_blush_jacket_1796405908232.jpg',
      '/src/assets/images/hero_boutique_atelier_1796405906086.jpg',
    ],
    illustrationVariant: 'jacket',
    editorialTag: 'إصدار محدود',
    isNewArrival: true,
    colors: [
      {
        id: 'sand-beige',
        name: 'بيج رملي',
        hex: '#C7AF95',
        colorGroup: 'بيج',
        imageUrl: '/src/assets/images/product_blush_jacket_1796405908232.jpg',
      },
      {
        id: 'ivory-pearl',
        name: 'عاجي لؤلؤي',
        hex: '#E7DFD4',
        colorGroup: 'عاجي',
      },
      {
        id: 'midnight-navy',
        name: 'كحلي ملكي',
        hex: '#2E3A4D',
        colorGroup: 'كحلي',
      },
    ],
  },
  {
    id: 'dress-champagne-pleated',
    title: 'فستان سهرة شيفون بكسرات ناعمة',
    category: 'dresses',
    categoryLabel: 'الفساتين',
    price: 620,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'فستان طويل بلون الشامبانيا الهادئ بتصميم بليسيه كامل يمنح انسيابية خفيفة مع كل خطوة، مع حزام خصر رفيع يبرز القوام برقة.',
    fabric: 'شيفون حريري مبطن',
    colorName: 'شامبانيا فاتح',
    colorHex: '#E8DAC8',
    imageUrl: '/src/assets/images/product_champagne_dress_1796405907780.jpg',
    illustrationVariant: 'dress',
    editorialTag: 'مجموعة السهرة',
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      {
        id: 'champagne-light',
        name: 'شامبانيا فاتح',
        hex: '#E8DAC8',
        colorGroup: 'عاجي',
        imageUrl: '/src/assets/images/product_champagne_dress_1796405907780.jpg',
      },
      {
        id: 'dusty-blush',
        name: 'وردي مغبر',
        hex: '#C59693',
        colorGroup: 'وردي',
        imageUrl: '/src/assets/images/product_dusty_rose_dress_1796405905933.jpg',
      },
      {
        id: 'sage-mist',
        name: 'زيتوني ناعم',
        hex: '#8B9682',
        colorGroup: 'زيتوني',
      },
    ],
  },
  {
    id: 'blouse-blush-satin',
    title: 'بلوزة ساتان ناعمة بياقة معقودة',
    category: 'blouses',
    categoryLabel: 'البلايز',
    price: 295,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'],
    description:
      'بلوزة من الساتان المطفي بلون وردي خفيف، تتميز بياقة يمكن ربطها بأساليب متعددة لتناسب إطلالات العمل والمناسبات الخاصة.',
    fabric: 'ساتان مطفي فاخر',
    colorName: 'وردي خدود',
    colorHex: '#DFC5C2',
    illustrationVariant: 'blouse',
    editorialTag: 'تصميم الأتيليه',
    isNewArrival: true,
    colors: [
      {
        id: 'blush-pink',
        name: 'وردي خدود',
        hex: '#DFC5C2',
        colorGroup: 'وردي',
      },
      {
        id: 'ivory-cream',
        name: 'عاجي كريمي',
        hex: '#EFEAE2',
        colorGroup: 'عاجي',
        imageUrl: '/src/assets/images/product_ivory_blouse_1796405906964.jpg',
      },
      {
        id: 'jet-black',
        name: 'أسود حريري',
        hex: '#2B2726',
        colorGroup: 'أسود',
      },
    ],
  },
  {
    id: 'pants-crepe-straight',
    title: 'بنطال كريب بخصر عالٍ وقصة مستقيمة',
    category: 'pants',
    categoryLabel: 'بناطيل',
    price: 310,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    description:
      'بنطال عملي وأنيق من الكريب الثقيل غير الشفاف بلون التوف الدافئ، مصمم بخصر مريح وقصة مستقيمة تنسدل بنعومة فوق الحذاء.',
    fabric: 'كريب مزدوج النسيج',
    colorName: 'توف دافئ',
    colorHex: '#B6A69B',
    illustrationVariant: 'pants',
    editorialTag: 'تصميم الأتيليه',
    isBestSeller: true,
    colors: [
      {
        id: 'warm-taupe',
        name: 'توف دافئ',
        hex: '#B6A69B',
        colorGroup: 'بيج',
      },
      {
        id: 'olive-sage',
        name: 'زيتوني أنيق',
        hex: '#8B9682',
        colorGroup: 'زيتوني',
      },
      {
        id: 'deep-navy',
        name: 'كحلي كلاسيكي',
        hex: '#2E3A4D',
        colorGroup: 'كحلي',
      },
    ],
  },
  {
    id: 'jacket-trench-ivory',
    title: 'معطف ترنش خفيف بحزام خصر',
    category: 'jackets',
    categoryLabel: 'جاكيتات',
    price: 590,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'معطف ترنش قصير من قطن الجبردين المعالج بلون عاجي ناعم، مع ياقة كلاسيكية عريضة وحزام خصر قابل للتعديل لإطلالة متجددة.',
    fabric: 'قطن جبردين فاخر',
    colorName: 'عاجي لؤلؤي',
    colorHex: '#E7DFD4',
    illustrationVariant: 'jacket',
    editorialTag: 'تصميم الأتيليه',
    colors: [
      {
        id: 'pearl-ivory',
        name: 'عاجي لؤلؤي',
        hex: '#E7DFD4',
        colorGroup: 'عاجي',
      },
      {
        id: 'warm-camel',
        name: 'بيج رملي',
        hex: '#C7AF95',
        colorGroup: 'بيج',
        imageUrl: '/src/assets/images/product_blush_jacket_1796405908232.jpg',
      },
      {
        id: 'olive-trench',
        name: 'زيتوني دافئ',
        hex: '#8B9682',
        colorGroup: 'زيتوني',
      },
    ],
  },
];
