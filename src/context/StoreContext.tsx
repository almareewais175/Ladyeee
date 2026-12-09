import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_DELIVERY_FEES,
  DEFAULT_PROMO_CODES,
  DEFAULT_STORE_WHATSAPP,
  DELIVERY_REGION_LABELS,
  FREE_SHIPPING_THRESHOLD,
  HERO_BANNER_IMAGE,
  INITIAL_PRODUCTS,
} from '../data/products';
import {
  CartItem,
  CategoryId,
  CollectionHighlightId,
  DeliveryRegionId,
  DeliveryRegionOption,
  HeroBannerConfig,
  HomepageSectionsConfig,
  NewProductInput,
  PriceRangeId,
  Product,
  ProductColorVariant,
  PromoCode,
  SizeOption,
  SortOption,
  StoreSettings,
  WishlistEntry,
} from '../types/store';
import {
  isProductBestSeller,
  isProductNewArrival,
  isProductOutOfStock,
  isSizeOutOfStock,
} from '../utils/productHighlights';

const PRODUCTS_STORAGE_KEY = 'ladies_style_products_v1';
const WISHLIST_STORAGE_KEY = 'ladies_style_wishlist_v1';
const HERO_BANNER_STORAGE_KEY = 'ladies_style_hero_banner_v1';
const STORE_SETTINGS_STORAGE_KEY = 'ladies_style_store_settings_v1';
const PROMO_CODES_STORAGE_KEY = 'ladies_style_promo_codes_v1';
const HOMEPAGE_SECTIONS_STORAGE_KEY = 'ladies_style_sections_v1';

export const DEFAULT_HERO_BANNER: HeroBannerConfig = {
  imageUrl: HERO_BANNER_IMAGE,
  title: '',
  subtitle: '',
  ctaText: '',
  showOverlay: false,
};

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  whatsappNumber: DEFAULT_STORE_WHATSAPP,
  westBankFee: DEFAULT_DELIVERY_FEES['west-bank'],
  jerusalemFee: DEFAULT_DELIVERY_FEES.jerusalem,
  interior48Fee: DEFAULT_DELIVERY_FEES['interior-48'],
  freeShippingEnabled: false,
  freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
};

export const DEFAULT_ANNOUNCEMENT_MESSAGES: string[] = [
  'الدفع عند الاستلام متوفر لكافة الطلبات 🛍️',
  'توصيل سريع لكافة مناطق فلسطين (الضفة، القدس، والداخل) 🚚',
  'توصيل مجاني للطلبات فوق 250 ₪ ✨',
];

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSectionsConfig = {
  showAnnouncementBar: true,
  announcementText: DEFAULT_ANNOUNCEMENT_MESSAGES[0],
  announcementMessages: DEFAULT_ANNOUNCEMENT_MESSAGES,
  showHeroBanner: true,
  showNewArrivalsSection: true,
  showBestSellersSection: true,
};

export interface ColorFilterOption {
  id: string;
  label: string;
  hex: string;
}

interface StoreContextValue {
  // Catalog state & smart filtering
  products: Product[];
  filteredProducts: Product[];
  availableColorFilters: ColorFilterOption[];
  selectedCategory: CategoryId;
  setSelectedCategory: (category: CategoryId) => void;
  collectionHighlight: CollectionHighlightId;
  setCollectionHighlight: (highlight: CollectionHighlightId) => void;
  newArrivalsCount: number;
  bestSellersCount: number;
  selectedSize: SizeOption | 'all';
  setSelectedSize: (size: SizeOption | 'all') => void;
  selectedColor: string | 'all';
  setSelectedColor: (colorGroup: string | 'all') => void;
  priceRange: PriceRangeId;
  setPriceRange: (range: PriceRangeId) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  hasActiveFilters: boolean;
  resetFilters: () => void;

  // Product detail modal state
  activeProduct: Product | null;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;

  // Interactive Size Guide modal state
  isSizeGuideOpen: boolean;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;

  // Add / Edit Product modal state
  isProductFormOpen: boolean;
  editingProduct: Product | null;
  openAddProduct: () => void;
  openEditProduct: (product: Product) => void;
  closeProductForm: () => void;

  // Hero Banner customization state
  heroBanner: HeroBannerConfig;
  isHeroBannerModalOpen: boolean;
  openHeroBannerModal: () => void;
  closeHeroBannerModal: () => void;
  updateHeroBanner: (config: HeroBannerConfig) => void;
  resetHeroBanner: () => void;

  // Store delivery, WhatsApp, homepage sections, promo codes & backup state
  storeSettings: StoreSettings;
  isStoreSettingsModalOpen: boolean;
  openStoreSettingsModal: () => void;
  closeStoreSettingsModal: () => void;
  updateStoreSettings: (settings: StoreSettings) => void;
  resetStoreSettings: () => void;
  homepageSections: HomepageSectionsConfig;
  updateHomepageSections: (patch: Partial<HomepageSectionsConfig>) => void;
  resetHomepageSections: () => void;
  promoCodes: PromoCode[];
  addPromoCode: (
    code: string,
    discountPercent: number
  ) => { ok: boolean; error?: string };
  removePromoCode: (code: string) => void;
  exportBackupJson: () => string;
  importBackupJson: (
    rawJson: string
  ) => { ok: boolean; error?: string; summary?: string };

  // Wishlist state & actions (persisted in localStorage)
  wishlist: WishlistEntry[];
  wishlistCount: number;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (
    product: Product,
    selectedVariant?: ProductColorVariant
  ) => void;
  removeFromWishlist: (productId: string) => void;

  // Shopping cart, promo discount & delivery calculator state & actions
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Product,
    size: SizeOption,
    quantity?: number,
    selectedVariant?: ProductColorVariant
  ) => void;
  removeFromCart: (itemKey: string) => void;
  updateCartQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;
  cartItemCount: number;
  cartSubtotal: number;
  appliedPromo: PromoCode | null;
  applyPromoCode: (rawCode: string) => { ok: boolean; error?: string };
  clearPromoCode: () => void;
  discountAmount: number;
  subtotalAfterDiscount: number;
  deliveryRegions: DeliveryRegionOption[];
  selectedDeliveryRegion: DeliveryRegionId | '';
  setSelectedDeliveryRegion: (region: DeliveryRegionId | '') => void;
  isFreeShippingActive: boolean;
  shippingFee: number;
  cartTotal: number;
  remainingForFreeShipping: number;

  // Product management actions
  addProduct: (input: NewProductInput) => Product;
  updateProduct: (productId: string, input: NewProductInput) => void;
  removeProduct: (productId: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function loadInitialProducts(): Product[] {
  try {
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return INITIAL_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

function loadInitialWishlist(): WishlistEntry[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (entry): entry is WishlistEntry =>
          Boolean(entry && typeof entry.productId === 'string')
      );
    }
    return [];
  } catch {
    return [];
  }
}

function loadInitialHeroBanner(): HeroBannerConfig {
  try {
    const raw = window.localStorage.getItem(HERO_BANNER_STORAGE_KEY);
    if (!raw) return DEFAULT_HERO_BANNER;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.imageUrl === 'string') {
      return {
        imageUrl: parsed.imageUrl || HERO_BANNER_IMAGE,
        title: typeof parsed.title === 'string' ? parsed.title : '',
        subtitle: typeof parsed.subtitle === 'string' ? parsed.subtitle : '',
        ctaText: typeof parsed.ctaText === 'string' ? parsed.ctaText : '',
        showOverlay: Boolean(parsed.showOverlay),
      };
    }
    return DEFAULT_HERO_BANNER;
  } catch {
    return DEFAULT_HERO_BANNER;
  }
}

function loadInitialStoreSettings(): StoreSettings {
  try {
    const raw = window.localStorage.getItem(STORE_SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_STORE_SETTINGS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return {
        whatsappNumber:
          typeof parsed.whatsappNumber === 'string' && parsed.whatsappNumber.trim()
            ? parsed.whatsappNumber.trim()
            : DEFAULT_STORE_WHATSAPP,
        westBankFee:
          typeof parsed.westBankFee === 'number' && parsed.westBankFee >= 0
            ? parsed.westBankFee
            : DEFAULT_DELIVERY_FEES['west-bank'],
        jerusalemFee:
          typeof parsed.jerusalemFee === 'number' && parsed.jerusalemFee >= 0
            ? parsed.jerusalemFee
            : DEFAULT_DELIVERY_FEES.jerusalem,
        interior48Fee:
          typeof parsed.interior48Fee === 'number' && parsed.interior48Fee >= 0
            ? parsed.interior48Fee
            : DEFAULT_DELIVERY_FEES['interior-48'],
        freeShippingEnabled: Boolean(parsed.freeShippingEnabled),
        freeShippingThreshold:
          typeof parsed.freeShippingThreshold === 'number' &&
          parsed.freeShippingThreshold > 0
            ? parsed.freeShippingThreshold
            : FREE_SHIPPING_THRESHOLD,
      };
    }
    return DEFAULT_STORE_SETTINGS;
  } catch {
    return DEFAULT_STORE_SETTINGS;
  }
}

function loadInitialPromoCodes(): PromoCode[] {
  try {
    const raw = window.localStorage.getItem(PROMO_CODES_STORAGE_KEY);
    if (raw === null) return DEFAULT_PROMO_CODES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (entry): entry is PromoCode =>
          Boolean(
            entry &&
              typeof entry.code === 'string' &&
              entry.code.trim() !== '' &&
              typeof entry.discountPercent === 'number' &&
              entry.discountPercent > 0 &&
              entry.discountPercent <= 100
          )
      );
    }
    return DEFAULT_PROMO_CODES;
  } catch {
    return DEFAULT_PROMO_CODES;
  }
}

const LEGACY_DEFAULT_ANNOUNCEMENT_TEXT =
  'تشكيلة ليديز ستايل الجديدة · توصيل للضفة والقدس ومناطق الداخل · الدفع عند الاستلام';

function parseAnnouncementMessages(parsed: Record<string, unknown>): string[] {
  if (Array.isArray(parsed.announcementMessages)) {
    return parsed.announcementMessages
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  if (
    typeof parsed.announcementText === 'string' &&
    parsed.announcementText.trim() !== '' &&
    parsed.announcementText.trim() !== LEGACY_DEFAULT_ANNOUNCEMENT_TEXT
  ) {
    return [parsed.announcementText.trim()];
  }
  return DEFAULT_ANNOUNCEMENT_MESSAGES;
}

function loadInitialHomepageSections(): HomepageSectionsConfig {
  try {
    const raw = window.localStorage.getItem(HOMEPAGE_SECTIONS_STORAGE_KEY);
    if (!raw) return DEFAULT_HOMEPAGE_SECTIONS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      const messages = parseAnnouncementMessages(
        parsed as Record<string, unknown>
      );
      return {
        showAnnouncementBar:
          typeof parsed.showAnnouncementBar === 'boolean'
            ? parsed.showAnnouncementBar
            : DEFAULT_HOMEPAGE_SECTIONS.showAnnouncementBar,
        announcementText:
          messages[0] ?? DEFAULT_HOMEPAGE_SECTIONS.announcementText,
        announcementMessages: messages,
        showHeroBanner:
          typeof parsed.showHeroBanner === 'boolean'
            ? parsed.showHeroBanner
            : DEFAULT_HOMEPAGE_SECTIONS.showHeroBanner,
        showNewArrivalsSection:
          typeof parsed.showNewArrivalsSection === 'boolean'
            ? parsed.showNewArrivalsSection
            : DEFAULT_HOMEPAGE_SECTIONS.showNewArrivalsSection,
        showBestSellersSection:
          typeof parsed.showBestSellersSection === 'boolean'
            ? parsed.showBestSellersSection
            : DEFAULT_HOMEPAGE_SECTIONS.showBestSellersSection,
      };
    }
    return DEFAULT_HOMEPAGE_SECTIONS;
  } catch {
    return DEFAULT_HOMEPAGE_SECTIONS;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Centralized product catalog state persisted in localStorage
  const [products, setProducts] = useState<Product[]>(loadInitialProducts);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [products]);

  // Hero Banner state persisted in localStorage
  const [heroBanner, setHeroBanner] = useState<HeroBannerConfig>(
    loadInitialHeroBanner
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        HERO_BANNER_STORAGE_KEY,
        JSON.stringify(heroBanner)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [heroBanner]);

  // Store delivery fees & WhatsApp number persisted in localStorage
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(
    loadInitialStoreSettings
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORE_SETTINGS_STORAGE_KEY,
        JSON.stringify(storeSettings)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [storeSettings]);

  // Store promo codes persisted in localStorage
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>(
    loadInitialPromoCodes
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PROMO_CODES_STORAGE_KEY,
        JSON.stringify(promoCodes)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [promoCodes]);

  // Homepage section visibility toggles persisted in localStorage
  const [homepageSections, setHomepageSections] =
    useState<HomepageSectionsConfig>(loadInitialHomepageSections);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        HOMEPAGE_SECTIONS_STORAGE_KEY,
        JSON.stringify(homepageSections)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [homepageSections]);

  // Smart catalog filter & search state
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [collectionHighlight, setCollectionHighlight] =
    useState<CollectionHighlightId>('all');
  const [selectedSize, setSelectedSize] = useState<SizeOption | 'all'>('all');
  const [selectedColor, setSelectedColor] = useState<string | 'all'>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  // Modals & Drawers state
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [isProductFormOpen, setIsProductFormOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isHeroBannerModalOpen, setIsHeroBannerModalOpen] =
    useState<boolean>(false);
  const [isStoreSettingsModalOpen, setIsStoreSettingsModalOpen] =
    useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Wishlist state persisted in localStorage
  const [wishlist, setWishlist] = useState<WishlistEntry[]>(loadInitialWishlist);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlist]);

  // Shopping cart line items, applied promo & delivery region state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [selectedDeliveryRegion, setSelectedDeliveryRegion] = useState<
    DeliveryRegionId | ''
  >('');

  // Dynamically derive available color filter options from current catalog products
  const availableColorFilters = useMemo<ColorFilterOption[]>(() => {
    const map = new Map<string, ColorFilterOption>();
    for (const product of products) {
      for (const variant of product.colors) {
        const key = (variant.colorGroup || variant.name).trim();
        if (key && !map.has(key)) {
          map.set(key, {
            id: key,
            label: key,
            hex: variant.hex,
          });
        }
      }
    }
    return Array.from(map.values());
  }, [products]);

  const newArrivalsCount = useMemo(
    () => products.filter((item) => isProductNewArrival(item)).length,
    [products]
  );

  const bestSellersCount = useMemo(
    () => products.filter((item) => isProductBestSeller(item)).length,
    [products]
  );

  // Filtered and sorted products derived cleanly from centralized state
  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matching = products.filter((item) => {
      if (
        collectionHighlight === 'new-arrival' &&
        !isProductNewArrival(item)
      ) {
        return false;
      }
      if (
        collectionHighlight === 'best-seller' &&
        !isProductBestSeller(item)
      ) {
        return false;
      }

      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      if (selectedSize !== 'all' && !item.sizes.includes(selectedSize)) {
        return false;
      }

      if (selectedColor !== 'all') {
        const hasColor = item.colors.some(
          (c) =>
            c.colorGroup === selectedColor ||
            c.name === selectedColor ||
            c.name.includes(selectedColor)
        );
        if (!hasColor) {
          return false;
        }
      }

      if (priceRange === 'under-300' && item.price >= 300) {
        return false;
      }
      if (priceRange === '300-500' && (item.price < 300 || item.price > 500)) {
        return false;
      }
      if (priceRange === 'over-500' && item.price <= 500) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        item.fabric.toLowerCase().includes(normalizedQuery) ||
        item.colorName.toLowerCase().includes(normalizedQuery) ||
        item.colors.some((c) => c.name.toLowerCase().includes(normalizedQuery))
      );
    });

    if (sortBy === 'price-asc') {
      return [...matching].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matching].sort((a, b) => b.price - a.price);
    }
    return matching;
  }, [
    products,
    collectionHighlight,
    selectedCategory,
    selectedSize,
    selectedColor,
    priceRange,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    collectionHighlight !== 'all' ||
    selectedCategory !== 'all' ||
    selectedSize !== 'all' ||
    selectedColor !== 'all' ||
    priceRange !== 'all' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    setCollectionHighlight('all');
    setSelectedCategory('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setPriceRange('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  // Modal & Drawer handlers
  const openProductDetail = (product: Product) => setActiveProduct(product);
  const closeProductDetail = () => setActiveProduct(null);

  const openSizeGuide = () => setIsSizeGuideOpen(true);
  const closeSizeGuide = () => setIsSizeGuideOpen(false);

  const openAddProduct = () => {
    setEditingProduct(null);
    setIsProductFormOpen(true);
  };

  const openEditProduct = (product: Product) => {
    setActiveProduct(null);
    setEditingProduct(product);
    setIsProductFormOpen(true);
  };

  const closeProductForm = () => {
    setIsProductFormOpen(false);
    setEditingProduct(null);
  };

  const openHeroBannerModal = () => setIsHeroBannerModalOpen(true);
  const closeHeroBannerModal = () => setIsHeroBannerModalOpen(false);
  const updateHeroBanner = (config: HeroBannerConfig) => setHeroBanner(config);
  const resetHeroBanner = () => setHeroBanner(DEFAULT_HERO_BANNER);

  const openStoreSettingsModal = () => setIsStoreSettingsModalOpen(true);
  const closeStoreSettingsModal = () => setIsStoreSettingsModalOpen(false);
  const updateStoreSettings = (settings: StoreSettings) =>
    setStoreSettings(settings);
  const resetStoreSettings = () => setStoreSettings(DEFAULT_STORE_SETTINGS);

  const updateHomepageSections = (patch: Partial<HomepageSectionsConfig>) => {
    setHomepageSections((prev) => {
      const next: HomepageSectionsConfig = { ...prev, ...patch };
      if (Array.isArray(patch.announcementMessages)) {
        next.announcementMessages = patch.announcementMessages;
        next.announcementText = patch.announcementMessages[0] ?? '';
      } else if (
        typeof patch.announcementText === 'string' &&
        !Array.isArray(patch.announcementMessages)
      ) {
        const trimmed = patch.announcementText.trim();
        next.announcementMessages = trimmed
          ? [trimmed, ...prev.announcementMessages.slice(1)]
          : prev.announcementMessages.slice(1);
        next.announcementText = next.announcementMessages[0] ?? '';
      }
      if (
        !next.showNewArrivalsSection &&
        collectionHighlight === 'new-arrival'
      ) {
        setCollectionHighlight('all');
      }
      if (
        !next.showBestSellersSection &&
        collectionHighlight === 'best-seller'
      ) {
        setCollectionHighlight('all');
      }
      return next;
    });
  };

  const resetHomepageSections = () =>
    setHomepageSections(DEFAULT_HOMEPAGE_SECTIONS);

  const exportBackupJson = (): string => {
    const payload = {
      app: 'Ladies Style',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        products,
        heroBanner,
        storeSettings,
        promoCodes,
        homepageSections,
        wishlist,
      },
    };
    return JSON.stringify(payload, null, 2);
  };

  const importBackupJson = (
    rawJson: string
  ): { ok: boolean; error?: string; summary?: string } => {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'ملف النسخة الاحتياطية غير صالح.' };
      }

      const source =
        parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;

      const hasValidKey =
        Array.isArray(source.products) ||
        (source.heroBanner && typeof source.heroBanner === 'object') ||
        (source.storeSettings && typeof source.storeSettings === 'object') ||
        Array.isArray(source.promoCodes) ||
        (source.homepageSections &&
          typeof source.homepageSections === 'object');

      if (!hasValidKey) {
        return {
          ok: false,
          error: 'الملف المرفوع لا يحتوي على بيانات متجر صالحة.',
        };
      }

      let restoredProductsCount = products.length;

      if (Array.isArray(source.products) && source.products.length > 0) {
        const validProducts = source.products.filter(
          (item: unknown): item is Product =>
            Boolean(
              item &&
                typeof item === 'object' &&
                typeof (item as Product).id === 'string' &&
                typeof (item as Product).title === 'string' &&
                typeof (item as Product).price === 'number'
            )
        );
        if (validProducts.length > 0) {
          setProducts(validProducts);
          restoredProductsCount = validProducts.length;
        }
      }

      if (
        source.heroBanner &&
        typeof source.heroBanner === 'object' &&
        typeof source.heroBanner.imageUrl === 'string'
      ) {
        setHeroBanner({
          imageUrl: source.heroBanner.imageUrl || HERO_BANNER_IMAGE,
          title:
            typeof source.heroBanner.title === 'string'
              ? source.heroBanner.title
              : '',
          subtitle:
            typeof source.heroBanner.subtitle === 'string'
              ? source.heroBanner.subtitle
              : '',
          ctaText:
            typeof source.heroBanner.ctaText === 'string'
              ? source.heroBanner.ctaText
              : '',
          showOverlay: Boolean(source.heroBanner.showOverlay),
        });
      }

      if (source.storeSettings && typeof source.storeSettings === 'object') {
        setStoreSettings({
          whatsappNumber:
            typeof source.storeSettings.whatsappNumber === 'string' &&
            source.storeSettings.whatsappNumber.trim()
              ? source.storeSettings.whatsappNumber.trim()
              : DEFAULT_STORE_WHATSAPP,
          westBankFee:
            typeof source.storeSettings.westBankFee === 'number' &&
            source.storeSettings.westBankFee >= 0
              ? source.storeSettings.westBankFee
              : DEFAULT_DELIVERY_FEES['west-bank'],
          jerusalemFee:
            typeof source.storeSettings.jerusalemFee === 'number' &&
            source.storeSettings.jerusalemFee >= 0
              ? source.storeSettings.jerusalemFee
              : DEFAULT_DELIVERY_FEES.jerusalem,
          interior48Fee:
            typeof source.storeSettings.interior48Fee === 'number' &&
            source.storeSettings.interior48Fee >= 0
              ? source.storeSettings.interior48Fee
              : DEFAULT_DELIVERY_FEES['interior-48'],
          freeShippingEnabled: Boolean(source.storeSettings.freeShippingEnabled),
          freeShippingThreshold:
            typeof source.storeSettings.freeShippingThreshold === 'number' &&
            source.storeSettings.freeShippingThreshold > 0
              ? source.storeSettings.freeShippingThreshold
              : FREE_SHIPPING_THRESHOLD,
        });
      }

      if (Array.isArray(source.promoCodes)) {
        const validPromos = source.promoCodes.filter(
          (entry: unknown): entry is PromoCode =>
            Boolean(
              entry &&
                typeof entry === 'object' &&
                typeof (entry as PromoCode).code === 'string' &&
                (entry as PromoCode).code.trim() !== '' &&
                typeof (entry as PromoCode).discountPercent === 'number' &&
                (entry as PromoCode).discountPercent > 0 &&
                (entry as PromoCode).discountPercent <= 100
            )
        );
        setPromoCodes(validPromos);
      }

      if (
        source.homepageSections &&
        typeof source.homepageSections === 'object'
      ) {
        const restoredMessages = parseAnnouncementMessages(
          source.homepageSections as Record<string, unknown>
        );
        setHomepageSections({
          showAnnouncementBar:
            typeof source.homepageSections.showAnnouncementBar === 'boolean'
              ? source.homepageSections.showAnnouncementBar
              : DEFAULT_HOMEPAGE_SECTIONS.showAnnouncementBar,
          announcementText:
            restoredMessages[0] ?? DEFAULT_HOMEPAGE_SECTIONS.announcementText,
          announcementMessages: restoredMessages,
          showHeroBanner:
            typeof source.homepageSections.showHeroBanner === 'boolean'
              ? source.homepageSections.showHeroBanner
              : DEFAULT_HOMEPAGE_SECTIONS.showHeroBanner,
          showNewArrivalsSection:
            typeof source.homepageSections.showNewArrivalsSection === 'boolean'
              ? source.homepageSections.showNewArrivalsSection
              : DEFAULT_HOMEPAGE_SECTIONS.showNewArrivalsSection,
          showBestSellersSection:
            typeof source.homepageSections.showBestSellersSection === 'boolean'
              ? source.homepageSections.showBestSellersSection
              : DEFAULT_HOMEPAGE_SECTIONS.showBestSellersSection,
        });
      }

      if (Array.isArray(source.wishlist)) {
        const validWishlist = source.wishlist.filter(
          (entry: unknown): entry is WishlistEntry =>
            Boolean(
              entry &&
                typeof entry === 'object' &&
                typeof (entry as WishlistEntry).productId === 'string'
            )
        );
        setWishlist(validWishlist);
      }

      return {
        ok: true,
        summary: `تمت استعادة بيانات المتجر (${restoredProductsCount} منتج) والإعدادات بنجاح.`,
      };
    } catch {
      return {
        ok: false,
        error: 'تعذّر قراءة ملف النسخة الاحتياطية. تأكدي من صحة ملف JSON.',
      };
    }
  };

  const addPromoCode = (
    rawCode: string,
    discountPercent: number
  ): { ok: boolean; error?: string } => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, error: 'يرجى كتابة اسم كود الخصم.' };
    }
    if (/\s/.test(normalized)) {
      return { ok: false, error: 'يجب ألا يحتوي كود الخصم على مسافات.' };
    }
    if (
      Number.isNaN(discountPercent) ||
      discountPercent <= 0 ||
      discountPercent > 100
    ) {
      return { ok: false, error: 'يرجى إدخال نسبة خصم صحيحة بين 1% و 100%.' };
    }
    const exists = promoCodes.some(
      (item) => item.code.toUpperCase() === normalized
    );
    if (exists) {
      return { ok: false, error: 'كود الخصم هذا موجود مسبقاً.' };
    }
    setPromoCodes((prev) => [
      { code: normalized, discountPercent: Math.round(discountPercent) },
      ...prev,
    ]);
    return { ok: true };
  };

  const removePromoCode = (code: string) => {
    const target = code.trim().toUpperCase();
    setPromoCodes((prev) =>
      prev.filter((item) => item.code.toUpperCase() !== target)
    );
    if (appliedPromoCode && appliedPromoCode.toUpperCase() === target) {
      setAppliedPromoCode(null);
    }
  };

  const openWishlist = () => setIsWishlistOpen(true);
  const closeWishlist = () => setIsWishlistOpen(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // Wishlist handlers
  const isInWishlist = (productId: string) =>
    wishlist.some((entry) => entry.productId === productId);

  const toggleWishlist = (
    product: Product,
    selectedVariant?: ProductColorVariant
  ) => {
    setWishlist((prev) => {
      const exists = prev.some((entry) => entry.productId === product.id);
      if (exists) {
        return prev.filter((entry) => entry.productId !== product.id);
      }
      return [
        {
          productId: product.id,
          colorName: selectedVariant?.name ?? product.colorName,
          colorHex: selectedVariant?.hex ?? product.colorHex,
        },
        ...prev,
      ];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((entry) => entry.productId !== productId));
  };

  const wishlistCount = useMemo(
    () =>
      wishlist.filter((entry) =>
        products.some((product) => product.id === entry.productId)
      ).length,
    [wishlist, products]
  );

  // Color-aware & stock-aware Cart handlers
  const addToCart = (
    product: Product,
    size: SizeOption,
    quantity = 1,
    selectedVariant?: ProductColorVariant
  ) => {
    if (isProductOutOfStock(product) || isSizeOutOfStock(product, size)) {
      return;
    }
    const safeQuantity = Math.max(1, quantity);
    const chosenVariant = selectedVariant ?? product.colors[0];
    const colorName = chosenVariant?.name ?? product.colorName;
    const colorHex = chosenVariant?.hex ?? product.colorHex;
    const imageUrl = chosenVariant?.imageUrl ?? product.imageUrl;
    const key = `${product.id}__${size}__${colorName}`;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + safeQuantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          size,
          colorName,
          colorHex,
          imageUrl,
          quantity: safeQuantity,
        },
      ];
    });
  };

  const removeFromCart = (itemKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== itemKey));
  };

  const updateCartQuantity = (itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setCart((prev) =>
      prev.map((entry) =>
        entry.key === itemKey ? { ...entry, quantity } : entry
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromoCode(null);
  };

  // Promo code application & validation
  const appliedPromo = useMemo<PromoCode | null>(() => {
    if (!appliedPromoCode) return null;
    return (
      promoCodes.find(
        (item) => item.code.toUpperCase() === appliedPromoCode.toUpperCase()
      ) ?? null
    );
  }, [promoCodes, appliedPromoCode]);

  const applyPromoCode = (
    rawCode: string
  ): { ok: boolean; error?: string } => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, error: 'يرجى إدخال كود الخصم أولاً.' };
    }
    const matched = promoCodes.find(
      (item) => item.code.toUpperCase() === normalized
    );
    if (!matched) {
      return { ok: false, error: 'كود الخصم غير صالح أو منتهي الصلاحية.' };
    }
    setAppliedPromoCode(matched.code);
    return { ok: true };
  };

  const clearPromoCode = () => setAppliedPromoCode(null);

  // Delivery regions derived from store owner settings
  const deliveryRegions = useMemo<DeliveryRegionOption[]>(
    () => [
      {
        id: 'west-bank',
        label: DELIVERY_REGION_LABELS['west-bank'],
        fee: storeSettings.westBankFee,
      },
      {
        id: 'jerusalem',
        label: DELIVERY_REGION_LABELS.jerusalem,
        fee: storeSettings.jerusalemFee,
      },
      {
        id: 'interior-48',
        label: DELIVERY_REGION_LABELS['interior-48'],
        fee: storeSettings.interior48Fee,
      },
    ],
    [storeSettings]
  );

  // Derived cart totals, promo discount & automatic regional delivery calculator
  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo || cartSubtotal <= 0) return 0;
    return Number(((cartSubtotal * appliedPromo.discountPercent) / 100).toFixed(2));
  }, [appliedPromo, cartSubtotal]);

  const subtotalAfterDiscount = useMemo(
    () => Math.max(0, Number((cartSubtotal - discountAmount).toFixed(2))),
    [cartSubtotal, discountAmount]
  );

  const isFreeShippingActive =
    storeSettings.freeShippingEnabled &&
    subtotalAfterDiscount >= storeSettings.freeShippingThreshold;

  const selectedRegionFee = useMemo(() => {
    if (!selectedDeliveryRegion) return 0;
    const matched = deliveryRegions.find(
      (region) => region.id === selectedDeliveryRegion
    );
    return matched ? matched.fee : 0;
  }, [deliveryRegions, selectedDeliveryRegion]);

  const shippingFee =
    cartSubtotal === 0 || !selectedDeliveryRegion || isFreeShippingActive
      ? 0
      : selectedRegionFee;

  const cartTotal = Number((subtotalAfterDiscount + shippingFee).toFixed(2));

  const remainingForFreeShipping = storeSettings.freeShippingEnabled
    ? Math.max(
        0,
        Number(
          (storeSettings.freeShippingThreshold - subtotalAfterDiscount).toFixed(
            2
          )
        )
      )
    : 0;

  // Store management CRUD actions
  const addProduct = (input: NewProductInput): Product => {
    const created: Product = {
      ...input,
      id: `item-${Date.now()}`,
    };
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const updateProduct = (productId: string, input: NewProductInput) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...input, id: productId } : item
      )
    );
  };

  const removeProduct = (productId: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    setCart((prev) => prev.filter((entry) => entry.product.id !== productId));
    setWishlist((prev) => prev.filter((entry) => entry.productId !== productId));
  };

  const value: StoreContextValue = {
    products,
    filteredProducts,
    availableColorFilters,
    selectedCategory,
    setSelectedCategory,
    collectionHighlight,
    setCollectionHighlight,
    newArrivalsCount,
    bestSellersCount,
    selectedSize,
    setSelectedSize,
    selectedColor,
    setSelectedColor,
    priceRange,
    setPriceRange,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    hasActiveFilters,
    resetFilters,
    activeProduct,
    openProductDetail,
    closeProductDetail,
    isSizeGuideOpen,
    openSizeGuide,
    closeSizeGuide,
    isProductFormOpen,
    editingProduct,
    openAddProduct,
    openEditProduct,
    closeProductForm,
    heroBanner,
    isHeroBannerModalOpen,
    openHeroBannerModal,
    closeHeroBannerModal,
    updateHeroBanner,
    resetHeroBanner,
    storeSettings,
    isStoreSettingsModalOpen,
    openStoreSettingsModal,
    closeStoreSettingsModal,
    updateStoreSettings,
    resetStoreSettings,
    homepageSections,
    updateHomepageSections,
    resetHomepageSections,
    promoCodes,
    addPromoCode,
    removePromoCode,
    exportBackupJson,
    importBackupJson,
    wishlist,
    wishlistCount,
    isWishlistOpen,
    openWishlist,
    closeWishlist,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    cart,
    isCartOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartItemCount,
    cartSubtotal,
    appliedPromo,
    applyPromoCode,
    clearPromoCode,
    discountAmount,
    subtotalAfterDiscount,
    deliveryRegions,
    selectedDeliveryRegion,
    setSelectedDeliveryRegion,
    isFreeShippingActive,
    shippingFee,
    cartTotal,
    remainingForFreeShipping,
    addProduct,
    updateProduct,
    removeProduct,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
