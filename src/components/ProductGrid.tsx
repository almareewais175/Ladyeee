import { useState } from 'react';
import {
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Settings2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  FILTER_SIZES,
  PRICE_RANGES,
  STORE_CATEGORIES,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { CollectionHighlightId, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

export function ProductGrid() {
  const {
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
    openAddProduct,
    openHeroBannerModal,
    openStoreSettingsModal,
    homepageSections,
  } = useStore();

  const [showSmartFilters, setShowSmartFilters] = useState(true);

  const currentCategoryLabel =
    STORE_CATEGORIES.find((cat) => cat.id === selectedCategory)?.label ?? 'الكل';

  const highlightTabs: {
    id: CollectionHighlightId;
    label: string;
    count: number;
  }[] = [
    { id: 'all', label: 'جميع المنتجات', count: products.length },
    ...(homepageSections.showNewArrivalsSection
      ? [
          {
            id: 'new-arrival' as CollectionHighlightId,
            label: 'وصل حديثاً',
            count: newArrivalsCount,
          },
        ]
      : []),
    ...(homepageSections.showBestSellersSection
      ? [
          {
            id: 'best-seller' as CollectionHighlightId,
            label: 'الأكثر مبيعاً',
            count: bestSellersCount,
          },
        ]
      : []),
  ];

  const headingTitle =
    collectionHighlight === 'new-arrival'
      ? selectedCategory === 'all'
        ? 'وصل حديثاً'
        : `وصل حديثاً · ${currentCategoryLabel}`
      : collectionHighlight === 'best-seller'
      ? selectedCategory === 'all'
        ? 'الأكثر مبيعاً'
        : `الأكثر مبيعاً · ${currentCategoryLabel}`
      : selectedCategory === 'all'
      ? 'جميع القطع النسائية'
      : currentCategoryLabel;

  return (
    <section
      id="catalog"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      aria-label="تشكيلة الأزياء"
    >
      {/* Section Header & Smart Filter Controls */}
      <div className="flex flex-col gap-5 border-b border-[#E5DDD5] pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#9E5E5B]">
              تشكيلة الأتيليه المختارة
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#261F1D] sm:text-3xl">
              {headingTitle}
            </h2>
          </div>

          {/* Count, Sort Control, Filter Toggle & Add Product Button */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="tabular-nums text-sm text-[#635652]">
              عرض <strong className="text-[#261F1D]">{filteredProducts.length}</strong>{' '}
              من أصل {products.length}{' '}
              {products.length === 1 ? 'قطعة' : 'قطع'}
            </span>

            <label className="flex items-center gap-2 text-sm text-[#635652]">
              <span className="whitespace-nowrap">ترتيب:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="ترتيب المنتجات"
                className="h-9 rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm text-[#261F1D] focus:border-[#9E5E5B] focus:outline-none"
              >
                <option value="featured">المميزة</option>
                <option value="price-asc">السعر: من الأقل</option>
                <option value="price-desc">السعر: من الأعلى</option>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setShowSmartFilters((prev) => !prev)}
              aria-expanded={showSmartFilters}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-white px-3 text-xs font-medium text-[#261F1D] whitespace-nowrap shrink-0 transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showSmartFilters ? 'إخفاء الفلاتر' : 'فلاتر ذكية'}</span>
            </button>

            <button
              type="button"
              onClick={openHeroBannerModal}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-white px-3 text-xs font-medium text-[#261F1D] whitespace-nowrap shrink-0 transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>تعديل البانر الرئيسي</span>
            </button>

            <button
              type="button"
              onClick={openStoreSettingsModal}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-white px-3 text-xs font-medium text-[#261F1D] whitespace-nowrap shrink-0 transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>لوحة تحكم المتجر</span>
            </button>

            <button
              type="button"
              onClick={openAddProduct}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#9E5E5B] bg-[#F6ECEA] px-3.5 text-xs font-semibold text-[#9E5E5B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#9E5E5B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>إضافة منتج جديد</span>
            </button>
          </div>
        </div>

        {/* Featured Collection Highlight Tabs (All / New Arrivals / Best Sellers) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5DDD5] bg-[#F3EDE7] p-1"
            role="tablist"
            aria-label="أقسام التشكيلة المميزة"
          >
            {highlightTabs.map((tab) => {
              const active = collectionHighlight === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCollectionHighlight(tab.id)}
                  className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B] ${
                    active
                      ? 'bg-[#9E5E5B] text-white'
                      : 'text-[#635652] hover:bg-white/70 hover:text-[#261F1D]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`tabular-nums text-xs ${
                      active ? 'text-white/90' : 'text-[#635652]'
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Category Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="تصفية حسب الفئة"
        >
          {STORE_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`h-10 rounded-lg px-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B] ${
                  active
                    ? 'bg-[#261F1D] text-white'
                    : 'border border-[#E5DDD5] bg-white text-[#635652] hover:border-[#9E5E5B] hover:text-[#261F1D]'
                }`}
              >
                {category.label}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#9E5E5B] whitespace-nowrap shrink-0 hover:bg-[#F6ECEA]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>إعادة ضبط الفلاتر</span>
            </button>
          )}
        </div>

        {/* Smart & Fast Filter Bar (Size, Color, Price Range in ₪) */}
        {showSmartFilters && (
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E5DDD5] bg-white p-4 md:grid-cols-3 md:items-center">
            {/* Size Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="ml-1 text-xs font-medium text-[#635652]">
                المقاس:
              </span>
              <button
                type="button"
                onClick={() => setSelectedSize('all')}
                className={`h-7 rounded border px-2 text-xs font-medium transition-colors ${
                  selectedSize === 'all'
                    ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                    : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652] hover:border-[#261F1D]/40'
                }`}
              >
                الكل
              </button>
              {FILTER_SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(active ? 'all' : size)}
                    className={`h-7 min-w-7 rounded border px-2 text-xs font-medium tabular-nums transition-colors ${
                      active
                        ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                        : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652] hover:border-[#261F1D]/40'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {/* Color Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#635652]">اللون:</span>
              <button
                type="button"
                onClick={() => setSelectedColor('all')}
                className={`h-7 rounded border px-2 text-xs font-medium transition-colors ${
                  selectedColor === 'all'
                    ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                    : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652] hover:border-[#261F1D]/40'
                }`}
              >
                الكل
              </button>
              {availableColorFilters.map((color) => {
                const active = selectedColor === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(active ? 'all' : color.id)}
                    title={color.label}
                    aria-label={`تصفية باللون ${color.label}`}
                    aria-pressed={active}
                    className={`inline-flex h-7 items-center gap-1.5 rounded border px-2 text-xs transition-colors ${
                      active
                        ? 'border-[#9E5E5B] bg-[#F6ECEA] font-medium text-[#9E5E5B]'
                        : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652] hover:border-[#261F1D]/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border border-[#261F1D]/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Price Range Filter (Shekel ₪) */}
            <div className="flex flex-wrap items-center gap-1.5 md:justify-end">
              <span className="ml-1 text-xs font-medium text-[#635652]">
                السعر:
              </span>
              {PRICE_RANGES.map((range) => {
                const active = priceRange === range.id;
                return (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => setPriceRange(range.id)}
                    className={`h-7 rounded border px-2.5 text-xs whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#9E5E5B] bg-[#F6ECEA] font-medium text-[#9E5E5B]'
                        : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652] hover:border-[#261F1D]/40'
                    }`}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Search Feedback Line */}
        {searchQuery.trim() !== '' && (
          <div className="flex items-center justify-between rounded-lg bg-[#F3EDE7] px-4 py-2.5 text-sm text-[#261F1D]">
            <span>
              نتائج البحث عن: <strong className="font-semibold">«{searchQuery}»</strong>
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-[#9E5E5B] hover:underline"
            >
              مسح البحث
            </button>
          </div>
        )}
      </div>

      {/* Product Grid or Friendly Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-xl border border-[#E5DDD5] bg-white px-6 py-16 text-center">
          <p className="font-display text-xl font-semibold text-[#261F1D]">
            عذراً، لم نجد قطعاً تطابق خيارات التصفية الحالية
          </p>
          <p className="mt-2 max-w-md text-sm text-[#635652]">
            جرّبي تغيير المقاس أو اللون أو نطاق السعر، أو أعيدي ضبط الفلاتر
            لاستعراض كافة قطع ليديز ستايل.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 h-10 rounded-lg bg-[#9E5E5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#874C49]"
          >
            إعادة ضبط الفلاتر وعرض الجميع
          </button>
        </div>
      )}
    </section>
  );
}
