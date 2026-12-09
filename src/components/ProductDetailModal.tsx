import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Pencil,
  Plus,
  Ruler,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductColorVariant, SizeOption } from '../types/store';
import { buildProductGallery } from '../utils/productGallery';
import {
  getAvailableProductSizes,
  isProductBestSeller,
  isProductNewArrival,
  isProductOutOfStock,
  isSizeOutOfStock,
} from '../utils/productHighlights';
import { AtelierIllustration } from './AtelierIllustration';

export function ProductDetailModal() {
  const {
    activeProduct,
    closeProductDetail,
    openEditProduct,
    addToCart,
    openCart,
    openSizeGuide,
    isInWishlist,
    toggleWishlist,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [selectedColor, setSelectedColor] = useState<ProductColorVariant | null>(
    null
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeProduct) {
      const available = getAvailableProductSizes(activeProduct);
      setSelectedSize(
        available[1] ?? available[0] ?? activeProduct.sizes[0]
      );
      setSelectedColor(activeProduct.colors[0] ?? null);
      setActiveSlideIndex(0);
      setQuantity(1);
      setAddedFeedback(false);
      setFailedImages({});
    }
  }, [activeProduct]);

  useEffect(() => {
    if (!activeProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProductDetail();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct, closeProductDetail]);

  const activeColor = activeProduct
    ? selectedColor ?? activeProduct.colors[0]
    : undefined;

  const slides = useMemo(() => {
    if (!activeProduct) return [];
    return buildProductGallery(activeProduct, activeColor);
  }, [activeProduct, activeColor]);

  if (!activeProduct) {
    return null;
  }

  const safeIndex =
    activeSlideIndex >= 0 && activeSlideIndex < slides.length
      ? activeSlideIndex
      : 0;
  const currentSlide = slides[safeIndex];
  const hasMultipleSlides = slides.length > 1;
  const favorited = isInWishlist(activeProduct.id);
  const newArrival = isProductNewArrival(activeProduct);
  const bestSeller = isProductBestSeller(activeProduct);
  const outOfStock = isProductOutOfStock(activeProduct);

  const showImage =
    currentSlide?.type === 'image' &&
    currentSlide.imageUrl &&
    !failedImages[currentSlide.imageUrl];

  const handleSelectColor = (variant: ProductColorVariant) => {
    setSelectedColor(variant);
    setActiveSlideIndex(0);
    setAddedFeedback(false);
  };

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handleAdd = () => {
    if (outOfStock || isSizeOutOfStock(activeProduct, selectedSize)) {
      return;
    }
    addToCart(activeProduct, selectedSize, quantity, activeColor);
    setAddedFeedback(true);
  };

  const handleViewCart = () => {
    closeProductDetail();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#261F1D]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={closeProductDetail}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#E5DDD5] bg-[#FAF7F4] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeProductDetail}
          aria-label="إغلاق نافذة المنتج"
          className="absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Product Gallery Column */}
        <div className="flex flex-col bg-[#F3EDE7] md:col-span-6">
          <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden">
            {showImage && currentSlide.imageUrl ? (
              <img
                key={currentSlide.imageUrl}
                src={currentSlide.imageUrl}
                alt={`${activeProduct.title} - ${currentSlide.colorName}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [currentSlide.imageUrl!]: true,
                  }))
                }
                className={`h-full w-full object-cover object-center ${
                  outOfStock ? 'opacity-70 grayscale-[20%]' : ''
                }`}
              />
            ) : (
              <div className={outOfStock ? 'h-full w-full opacity-70' : 'h-full w-full'}>
                <AtelierIllustration
                  variant={activeProduct.illustrationVariant}
                  colorHex={currentSlide?.colorHex ?? activeProduct.colorHex}
                  colorName={currentSlide?.colorName ?? activeProduct.colorName}
                  fabric={activeProduct.fabric}
                />
              </div>
            )}

            {/* Out of Stock Overlay Ribbon */}
            {outOfStock && (
              <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 bg-[#261F1D]/85 py-2.5 text-center text-sm font-bold tracking-wide text-white backdrop-blur-[1px]">
                نفدت الكمية
              </div>
            )}

            {/* Corner Highlight Badges ("جديد" / "الأكثر مبيعاً") */}
            {(newArrival || bestSeller) && !outOfStock && (
              <div className="pointer-events-none absolute right-4 top-4 z-10 flex flex-wrap items-center gap-1.5">
                {newArrival && (
                  <span className="rounded-md bg-[#9E5E5B] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                    جديد
                  </span>
                )}
                {bestSeller && (
                  <span className="rounded-md bg-[#261F1D] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
                    الأكثر مبيعاً
                  </span>
                )}
              </div>
            )}

            {/* RTL Carousel Controls */}
            {hasMultipleSlides && (
              <>
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="الصورة السابقة"
                  className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5DDD5] bg-white/90 text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="الصورة التالية"
                  className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5DDD5] bg-white/90 text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="tabular-nums absolute bottom-3 right-3 rounded-md bg-[#261F1D]/70 px-2.5 py-1 text-xs font-medium text-white">
                  {safeIndex + 1} / {slides.length}
                </div>
              </>
            )}
          </div>

          {/* Thumbnails Strip */}
          {hasMultipleSlides && (
            <div
              className="flex items-center gap-2.5 overflow-x-auto border-t border-[#E5DDD5] bg-[#FAF7F4] p-3"
              role="group"
              aria-label="معرض صور المنتج"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                const thumbHasImage =
                  slide.type === 'image' &&
                  slide.imageUrl &&
                  !failedImages[slide.imageUrl];

                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    aria-label={`عرض الصورة ${idx + 1}`}
                    aria-pressed={isActive}
                    className={`relative h-16 w-12 shrink-0 overflow-hidden rounded-lg border transition-all ${
                      isActive
                        ? 'border-[#9E5E5B] ring-2 ring-[#9E5E5B] ring-offset-1'
                        : 'border-[#E5DDD5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    {thumbHasImage && slide.imageUrl ? (
                      <img
                        src={slide.imageUrl}
                        alt={`مصغرة ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center bg-[#F3EDE7]"
                        title={slide.colorName}
                      >
                        <span
                          className="h-5 w-5 rounded-full border border-[#261F1D]/20"
                          style={{ backgroundColor: slide.colorHex }}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-xs font-medium text-[#9E5E5B]">
              {activeProduct.categoryLabel} · {activeProduct.fabric}
            </p>

            <div className="mt-2 flex items-start justify-between gap-3">
              <h2
                id="product-modal-title"
                className="font-display text-2xl font-bold leading-snug text-[#261F1D]"
              >
                {activeProduct.title}
              </h2>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditProduct(activeProduct)}
                  aria-label="تعديل هذا المنتج"
                  title="تعديل المنتج"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD5] bg-white text-[#635652] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct, activeColor)}
                  aria-label={
                    favorited ? 'إزالة من المفضلة' : 'حفظ في المفضلة'
                  }
                  aria-pressed={favorited}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                    favorited
                      ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                      : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#9E5E5B] hover:text-[#9E5E5B]'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${favorited ? 'fill-[#9E5E5B]' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <p className="mt-3 tabular-nums text-xl font-bold text-[#261F1D]">
              {activeProduct.price} ₪
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#635652]">
              {activeProduct.description}
            </p>

            {/* Interactive Color Swatches */}
            <div className="mt-6 border-t border-[#E5DDD5] pt-5">
              <div className="flex items-center gap-2 text-sm text-[#261F1D]">
                <span className="text-[#635652]">اللون المختار:</span>
                <span className="font-semibold">
                  {activeColor?.name ?? activeProduct.colorName}
                </span>
              </div>

              {activeProduct.colors.length > 0 && (
                <div
                  className="mt-3 flex flex-wrap items-center gap-2.5"
                  role="group"
                  aria-label="اختيار اللون"
                >
                  {activeProduct.colors.map((variant) => {
                    const isSelected = activeColor?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => handleSelectColor(variant)}
                        aria-label={`اختيار اللون ${variant.name}`}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                          isSelected
                            ? 'border-[#9E5E5B] bg-[#F6ECEA] font-semibold text-[#9E5E5B]'
                            : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#261F1D]/40'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 rounded-full border border-[#261F1D]/20"
                          style={{ backgroundColor: variant.hex }}
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Size Selection + Interactive Size Guide Trigger */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-[#261F1D]">اختاري المقاس</span>
                <button
                  type="button"
                  onClick={openSizeGuide}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E5E5B] underline-offset-4 hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>دليل المقاسات</span>
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeProduct.sizes.map((size) => {
                  const sizeOut =
                    outOfStock || isSizeOutOfStock(activeProduct, size);
                  const isSelected = !sizeOut && selectedSize === size;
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
                          setAddedFeedback(false);
                        }
                      }}
                      className={`h-10 min-w-[3.25rem] flex-1 rounded-lg border px-2 text-sm font-semibold tabular-nums transition-colors ${
                        sizeOut
                          ? 'cursor-not-allowed border-[#E5DDD5] bg-[#F3EDE7] text-[#635652]/60 line-through opacity-55'
                          : isSelected
                          ? 'border-[#9E5E5B] bg-[#9E5E5B] text-white'
                          : 'border-[#E5DDD5] bg-white text-[#261F1D] hover:border-[#9E5E5B]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-medium text-[#261F1D]">الكمية</span>
              <div className="inline-flex h-10 items-center rounded-lg border border-[#E5DDD5] bg-white">
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="إنقاص الكمية"
                  className="flex h-full w-10 items-center justify-center text-[#635652] hover:text-[#261F1D] disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="tabular-nums w-10 text-center text-sm font-semibold text-[#261F1D]">
                  {quantity}
                </span>
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="زيادة الكمية"
                  className="flex h-full w-10 items-center justify-center text-[#635652] hover:text-[#261F1D] disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Purchase CTA Buttons */}
          <div className="mt-8 flex flex-col gap-2.5 border-t border-[#E5DDD5] pt-5">
            <button
              type="button"
              disabled={outOfStock}
              onClick={handleAdd}
              className={`flex h-12 w-full items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1D] ${
                outOfStock
                  ? 'cursor-not-allowed bg-[#E5DDD5] text-[#635652]'
                  : 'bg-[#9E5E5B] text-white hover:bg-[#874C49]'
              }`}
            >
              {outOfStock ? (
                <span>نفدت الكمية حالياً</span>
              ) : addedFeedback ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>تمت الإضافة إلى الحقيبة</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    إضافة إلى الحقيبة · {activeProduct.price * quantity} ₪
                  </span>
                </>
              )}
            </button>

            {addedFeedback && (
              <button
                type="button"
                onClick={handleViewCart}
                className="flex h-10 w-full items-center justify-center rounded-lg border border-[#261F1D] bg-white text-sm font-medium text-[#261F1D] transition-colors hover:bg-[#F3EDE7]"
              >
                عرض حقيبة التسوق وإتمام الطلب
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
