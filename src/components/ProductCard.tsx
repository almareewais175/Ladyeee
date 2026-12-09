import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Pencil,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, ProductColorVariant, SizeOption } from '../types/store';
import { buildProductGallery } from '../utils/productGallery';
import {
  getAvailableProductSizes,
  isProductBestSeller,
  isProductNewArrival,
  isProductOutOfStock,
  isSizeOutOfStock,
} from '../utils/productHighlights';
import { AtelierIllustration } from './AtelierIllustration';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    addToCart,
    openProductDetail,
    openEditProduct,
    isInWishlist,
    toggleWishlist,
  } = useStore();

  const availableSizes = getAvailableProductSizes(product);
  const outOfStock = isProductOutOfStock(product);

  const [selectedSize, setSelectedSize] = useState<SizeOption>(
    availableSizes[1] ?? availableSizes[0] ?? product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<ProductColorVariant>(
    product.colors[0]
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedColor((prev) => {
      const updated = product.colors.find((c) => c.id === prev?.id);
      return updated ?? product.colors[0];
    });
    const currentAvailable = getAvailableProductSizes(product);
    if (
      currentAvailable.length > 0 &&
      !currentAvailable.includes(selectedSize)
    ) {
      setSelectedSize(currentAvailable[0]);
    } else if (!product.sizes.includes(selectedSize)) {
      setSelectedSize(product.sizes[0]);
    }
    setActiveSlideIndex(0);
  }, [product, selectedSize]);

  const slides = useMemo(
    () => buildProductGallery(product, selectedColor),
    [product, selectedColor]
  );

  const safeIndex =
    activeSlideIndex >= 0 && activeSlideIndex < slides.length
      ? activeSlideIndex
      : 0;
  const currentSlide = slides[safeIndex];
  const hasMultipleSlides = slides.length > 1;
  const favorited = isInWishlist(product.id);
  const newArrival = isProductNewArrival(product);
  const bestSeller = isProductBestSeller(product);

  const handleQuickAdd = () => {
    if (outOfStock || isSizeOutOfStock(product, selectedSize)) {
      return;
    }
    addToCart(product, selectedSize, 1, selectedColor);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleSelectColor = (variant: ProductColorVariant) => {
    setSelectedColor(variant);
    setActiveSlideIndex(0);
    setJustAdded(false);
  };

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const showImage =
    currentSlide.type === 'image' &&
    currentSlide.imageUrl &&
    !failedImages[currentSlide.imageUrl];

  return (
    <article className="group flex flex-col rounded-xl border border-[#E5DDD5] bg-white transition-transform duration-200 hover:-translate-y-0.5">
      {/* Product Media Frame (Uniform 3:4 Aspect Ratio) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-xl bg-[#F3EDE7]">
        <button
          type="button"
          onClick={() => openProductDetail(product)}
          aria-label={`عرض تفاصيل ${product.title}`}
          className="block h-full w-full text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
        >
          {showImage && currentSlide.imageUrl ? (
            <img
              key={currentSlide.imageUrl}
              src={currentSlide.imageUrl}
              alt={`${product.title} - ${currentSlide.colorName}`}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [currentSlide.imageUrl!]: true,
                }))
              }
              className={`h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] ${
                outOfStock ? 'opacity-70 grayscale-[20%]' : ''
              }`}
            />
          ) : (
            <div className={outOfStock ? 'h-full w-full opacity-70' : 'h-full w-full'}>
              <AtelierIllustration
                variant={product.illustrationVariant}
                colorHex={currentSlide.colorHex}
                colorName={currentSlide.colorName}
                fabric={product.fabric}
              />
            </div>
          )}
        </button>

        {/* Out of Stock Overlay Ribbon */}
        {outOfStock && (
          <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 bg-[#261F1D]/85 py-2 text-center text-xs font-bold tracking-wide text-white backdrop-blur-[1px]">
            نفدت الكمية
          </div>
        )}

        {/* Corner Highlight Badges ("جديد" / "الأكثر مبيعاً") */}
        {(newArrival || bestSeller) && !outOfStock && (
          <div className="pointer-events-none absolute right-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
            {newArrival && (
              <span className="rounded-md bg-[#9E5E5B] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                جديد
              </span>
            )}
            {bestSeller && (
              <span className="rounded-md bg-[#261F1D] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                الأكثر مبيعاً
              </span>
            )}
          </div>
        )}

        {/* Top-Left Action Buttons (Edit & Wishlist) */}
        <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openEditProduct(product);
            }}
            aria-label={`تعديل ${product.title}`}
            title="تعديل المنتج"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DDD5] bg-[#FAF7F4]/95 text-[#635652] opacity-95 transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product, selectedColor);
            }}
            aria-label={
              favorited
                ? `إزالة ${product.title} من المفضلة`
                : `إضافة ${product.title} إلى المفضلة`
            }
            aria-pressed={favorited}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DDD5] bg-[#FAF7F4]/95 text-[#261F1D] transition-colors hover:border-[#9E5E5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                favorited ? 'fill-[#9E5E5B] text-[#9E5E5B]' : 'text-[#635652]'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Quick Gallery Carousel Arrows (only when >1 slide) */}
        {hasMultipleSlides && (
          <>
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="الصورة السابقة"
              className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5DDD5] bg-[#FAF7F4]/90 text-[#261F1D] opacity-90 transition-opacity hover:border-[#9E5E5B] hover:text-[#9E5E5B] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="الصورة التالية"
              className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5DDD5] bg-[#FAF7F4]/90 text-[#261F1D] opacity-90 transition-opacity hover:border-[#9E5E5B] hover:text-[#9E5E5B] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Quick Indicator Dots */}
            <div
              className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#261F1D]/45 px-2.5 py-1 backdrop-blur-[2px]"
              role="group"
              aria-label="صور المنتج"
            >
              {slides.map((slide, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlideIndex(idx);
                    }}
                    aria-label={`عرض الصورة ${idx + 1}`}
                    aria-pressed={active}
                    className={`h-1.5 rounded-full transition-all ${
                      active ? 'w-4 bg-white' : 'w-1.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}

        {/* Subtle Quick-View Affordance */}
        <button
          type="button"
          onClick={() => openProductDetail(product)}
          className="absolute bottom-3 right-3 z-10 hidden h-8 items-center gap-1 rounded-lg border border-[#E5DDD5] bg-[#FAF7F4]/95 px-2.5 text-xs font-medium text-[#261F1D] transition-opacity hover:border-[#9E5E5B] hover:text-[#9E5E5B] sm:inline-flex sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>التفاصيل</span>
        </button>
      </div>

      {/* Product Information */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Unboxed Metadata Kicker (Zero-Pill Rule) */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#635652]">
            <span className="truncate">
              {product.categoryLabel} · {product.fabric}
            </span>
            {product.editorialTag && (
              <span className="shrink-0 font-medium text-[#9E5E5B]">
                {product.editorialTag}
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#261F1D]">
            <button
              type="button"
              onClick={() => openProductDetail(product)}
              className="text-right transition-colors hover:text-[#9E5E5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
            >
              {product.title}
            </button>
          </h3>

          {/* Price & Selected Color Name */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <p className="tabular-nums text-[15px] font-bold text-[#261F1D]">
              {product.price} ₪
            </p>
            <span className="truncate text-xs text-[#635652]">
              {selectedColor?.name ?? product.colorName}
            </span>
          </div>

          {/* Interactive Color Swatches */}
          {product.colors.length > 0 && (
            <div
              className="mt-3 flex flex-wrap items-center gap-2"
              role="group"
              aria-label={`ألوان ${product.title}`}
            >
              {product.colors.map((variant) => {
                const isSelected = selectedColor?.id === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => handleSelectColor(variant)}
                    title={variant.name}
                    aria-label={`اختيار اللون ${variant.name}`}
                    aria-pressed={isSelected}
                    className={`h-6 w-6 rounded-full border transition-transform ${
                      isSelected
                        ? 'scale-105 border-[#9E5E5B] ring-2 ring-[#9E5E5B] ring-offset-2 ring-offset-white'
                        : 'border-[#261F1D]/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: variant.hex }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Interactive Size Selector & Add-to-Bag Row */}
        <div className="mt-4 border-t border-[#E5DDD5] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#635652]">المقاس:</span>
            <div
              className="flex flex-wrap items-center gap-1"
              role="group"
              aria-label={`اختيار مقاس ${product.title}`}
            >
              {product.sizes.map((size) => {
                const sizeOut = outOfStock || isSizeOutOfStock(product, size);
                const active = !sizeOut && selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={sizeOut}
                    aria-disabled={sizeOut}
                    title={sizeOut ? 'نفد هذا المقاس' : undefined}
                    onClick={() => {
                      if (!sizeOut) {
                        setSelectedSize(size);
                      }
                    }}
                    className={`h-7 min-w-7 rounded border px-1.5 text-xs font-medium tabular-nums transition-colors ${
                      sizeOut
                        ? 'cursor-not-allowed border-[#E5DDD5] bg-[#F3EDE7] text-[#635652]/60 line-through opacity-55'
                        : active
                        ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                        : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#261F1D]/40 hover:text-[#261F1D]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleQuickAdd}
            className={`mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1D] ${
              outOfStock
                ? 'cursor-not-allowed bg-[#E5DDD5] text-[#635652]'
                : justAdded
                ? 'bg-[#261F1D] text-white'
                : 'bg-[#F3EDE7] text-[#261F1D] hover:bg-[#9E5E5B] hover:text-white'
            }`}
          >
            {outOfStock ? (
              <span>نفدت الكمية</span>
            ) : justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>تمت الإضافة للحقيبة</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>إضافة إلى الحقيبة</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
