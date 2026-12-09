import { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product, SizeOption } from '../types/store';
import {
  getAvailableProductSizes,
  isProductOutOfStock,
  isSizeOutOfStock,
} from '../utils/productHighlights';
import { AtelierIllustration } from './AtelierIllustration';

export function WishlistDrawer() {
  const {
    products,
    wishlist,
    wishlistCount,
    isWishlistOpen,
    closeWishlist,
    removeFromWishlist,
    addToCart,
    openProductDetail,
  } = useStore();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, SizeOption>>(
    {}
  );

  useEffect(() => {
    if (!isWishlistOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeWishlist();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) {
    return null;
  }

  const savedItems = wishlist
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      if (!product) return null;
      const variant =
        product.colors.find((c) => c.name === entry.colorName) ??
        product.colors[0];
      return { entry, product, variant };
    })
    .filter(
      (
        item
      ): item is {
        entry: (typeof wishlist)[number];
        product: Product;
        variant: Product['colors'][number];
      } => item !== null
    );

  const getChosenSize = (product: Product): SizeOption => {
    const available = getAvailableProductSizes(product);
    const saved = selectedSizes[product.id];
    if (saved && available.includes(saved)) {
      return saved;
    }
    return available[1] ?? available[0] ?? product.sizes[0];
  };

  const handleMoveToCart = (
    product: Product,
    variant: Product['colors'][number]
  ) => {
    if (isProductOutOfStock(product)) return;
    const size = getChosenSize(product);
    if (isSizeOutOfStock(product, size)) return;
    addToCart(product, size, 1, variant);
    removeFromWishlist(product.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#261F1D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="القائمة المفضلة"
      onClick={closeWishlist}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-r border-[#E5DDD5] bg-[#FAF7F4]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5DDD5] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <Heart
              className="h-5 w-5 fill-[#9E5E5B] text-[#9E5E5B]"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-bold text-[#261F1D]">
              القائمة المفضلة
            </h2>
            {wishlistCount > 0 && (
              <span className="tabular-nums text-sm text-[#635652]">
                ({wishlistCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            aria-label="إغلاق القائمة المفضلة"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EDE7] text-[#9E5E5B]">
                <Heart className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-[#261F1D]">
                قائمتكِ المفضلة فارغة
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#635652]">
                اضغطي على أيقونة القلب بجانب أي قطعة لحفظها والرجوع إليها لاحقاً.
              </p>
              <button
                type="button"
                onClick={closeWishlist}
                className="mt-6 h-10 rounded-lg bg-[#9E5E5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#874C49]"
              >
                تصفحي التشكيلة
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5DDD5]">
              {savedItems.map(({ product, variant }) => {
                const chosenSize = getChosenSize(product);
                const previewImage = variant?.imageUrl;
                const outOfStock = isProductOutOfStock(product);

                return (
                  <li key={product.id} className="flex gap-4 py-4">
                    <button
                      type="button"
                      onClick={() => {
                        closeWishlist();
                        openProductDetail(product);
                      }}
                      className="relative h-28 w-22 shrink-0 overflow-hidden rounded-lg border border-[#E5DDD5] bg-[#F3EDE7] text-right"
                    >
                      {previewImage ? (
                        <img
                          src={previewImage}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover ${
                            outOfStock ? 'opacity-65' : ''
                          }`}
                        />
                      ) : (
                        <AtelierIllustration
                          variant={product.illustrationVariant}
                          colorHex={variant?.hex ?? product.colorHex}
                          colorName={variant?.name ?? product.colorName}
                          fabric={product.fabric}
                        />
                      )}
                      {outOfStock && (
                        <span className="absolute inset-x-0 bottom-0 bg-[#261F1D]/85 py-0.5 text-center text-[10px] font-semibold text-white">
                          نفدت الكمية
                        </span>
                      )}
                    </button>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[#261F1D]">
                            {product.title}
                          </h3>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#635652]">
                            <span
                              aria-hidden="true"
                              className="inline-block h-2.5 w-2.5 rounded-full border border-[#261F1D]/20"
                              style={{
                                backgroundColor: variant?.hex ?? product.colorHex,
                              }}
                            />
                            <span>{variant?.name ?? product.colorName}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums font-bold text-[#261F1D]">
                              {product.price} ₪
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromWishlist(product.id)}
                          aria-label={`إزالة ${product.title} من المفضلة`}
                          className="rounded p-1 text-[#635652] transition-colors hover:bg-[#F3EDE7] hover:text-[#9E5E5B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Size & Move to Cart row */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {product.sizes.map((size) => {
                            const sizeOut =
                              outOfStock || isSizeOutOfStock(product, size);
                            return (
                              <button
                                key={size}
                                type="button"
                                disabled={sizeOut}
                                aria-disabled={sizeOut}
                                onClick={() => {
                                  if (!sizeOut) {
                                    setSelectedSizes((prev) => ({
                                      ...prev,
                                      [product.id]: size,
                                    }));
                                  }
                                }}
                                className={`h-7 min-w-7 rounded border px-1.5 text-[11px] font-medium tabular-nums transition-colors ${
                                  sizeOut
                                    ? 'cursor-not-allowed border-[#E5DDD5] bg-[#F3EDE7] text-[#635652]/60 line-through opacity-55'
                                    : chosenSize === size
                                    ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                                    : 'border-[#E5DDD5] bg-white text-[#635652]'
                                }`}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          disabled={outOfStock}
                          onClick={() => handleMoveToCart(product, variant)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors ${
                            outOfStock
                              ? 'cursor-not-allowed bg-[#E5DDD5] text-[#635652]'
                              : 'bg-[#9E5E5B] text-white hover:bg-[#874C49]'
                          }`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{outOfStock ? 'نفدت الكمية' : 'نقل للحقيبة'}</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
