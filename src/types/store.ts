/**
 * Core Domain Types for Ladies Style (ليديز ستايل) Women's Boutique
 * Structured cleanly to support store management (add/edit/delete products)
 * and local persistence without modifying UI components.
 */

export type CategoryId = 'all' | 'dresses' | 'blouses' | 'pants' | 'jackets';

export type ProductCategoryId = Exclude<CategoryId, 'all'>;

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type PriceRangeId = 'all' | 'under-300' | '300-500' | 'over-500';

export type CollectionHighlightId = 'all' | 'new-arrival' | 'best-seller';

export type IllustrationVariant = 'blouse' | 'pants' | 'jacket' | 'dress';

export interface CategoryTab {
  id: CategoryId;
  label: string;
}

export interface ProductColorVariant {
  id: string;
  name: string;
  hex: string;
  colorGroup: string; // Used for smart color filtering
  imageUrl?: string;
}

export interface Product {
  id: string;
  title: string;
  category: ProductCategoryId;
  categoryLabel: string;
  price: number;
  sizes: SizeOption[];
  description: string;
  fabric: string;
  colorName: string;
  colorHex: string;
  colors: ProductColorVariant[];
  imageUrl?: string;
  images?: string[];
  illustrationVariant: IllustrationVariant;
  editorialTag?: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  inStock?: boolean;
  outOfStockSizes?: SizeOption[];
}

/**
 * Input shape for adding or updating products.
 */
export type NewProductInput = Omit<Product, 'id'>;

export interface CartItem {
  key: string; // `${productId}__${size}__${colorName}`
  product: Product;
  size: SizeOption;
  colorName: string;
  colorHex: string;
  imageUrl?: string;
  quantity: number;
}

export interface WishlistEntry {
  productId: string;
  colorName?: string;
  colorHex?: string;
}

export type DeliveryRegionId = 'west-bank' | 'jerusalem' | 'interior-48';

export interface DeliveryRegionOption {
  id: DeliveryRegionId;
  label: string;
  fee: number;
}

export interface StoreSettings {
  whatsappNumber: string;
  westBankFee: number;
  jerusalemFee: number;
  interior48Fee: number;
  freeShippingEnabled: boolean;
  freeShippingThreshold: number;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  regionLabel: string;
  address: string;
  notes?: string;
  subtotal: number;
  promoCode?: string;
  discountPercent?: number;
  discountAmount?: number;
  deliveryFee: number;
  totalAmount: number;
  itemCount: number;
  whatsappUrl: string;
  paymentMethod: 'cod';
}

export interface HeroBannerConfig {
  imageUrl: string;
  title: string;
  subtitle: string;
  ctaText: string;
  showOverlay: boolean;
}

export interface HomepageSectionsConfig {
  showAnnouncementBar: boolean;
  announcementText: string;
  announcementMessages: string[];
  showHeroBanner: boolean;
  showNewArrivalsSection: boolean;
  showBestSellersSection: boolean;
}
