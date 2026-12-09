import { useState } from 'react';
import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { CategoryId } from '../types/store';

export function Header() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    cartItemCount,
    openCart,
    wishlistCount,
    openWishlist,
  } = useStore();

  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleCategorySelect = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD5] bg-[#FAF7F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={() => handleCategorySelect('all')}
          className="font-display text-2xl font-bold tracking-tight text-[#261F1D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E5E5B]"
        >
          ليديز ستايل
        </a>

        {/* Zone 2: Category Filter Tabs (Desktop) */}
        <nav
          aria-label="تصنيفات المتجر"
          className="hidden lg:flex items-center gap-1"
        >
          {STORE_CATEGORIES.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategorySelect(tab.id)}
                className={`relative px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B] ${
                  isActive
                    ? 'text-[#9E5E5B]'
                    : 'text-[#635652] hover:text-[#261F1D]'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-0.5 bg-[#9E5E5B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search Input & Shopping Bag Action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Desktop Search Bar */}
          <div className="relative hidden md:block w-56 lg:w-60">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#635652]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحثي عن قطعة..."
              aria-label="ابحثي عن قطعة في المتجر"
              className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-white pr-9 pl-8 text-sm text-[#261F1D] placeholder:text-[#635652]/70 transition-colors focus:border-[#9E5E5B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#635652] hover:text-[#261F1D]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label={mobileSearchOpen ? 'إغلاق البحث' : 'فتح البحث'}
            aria-expanded={mobileSearchOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] md:hidden"
          >
            {mobileSearchOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={openWishlist}
            aria-label={`القائمة المفضلة، ${wishlistCount} قطع`}
            className="relative flex h-10 items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm font-medium text-[#261F1D] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#9E5E5B] hover:text-[#9E5E5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E5E5B]"
          >
            <Heart
              className={`h-4 w-4 shrink-0 ${
                wishlistCount > 0 ? 'fill-[#9E5E5B] text-[#9E5E5B]' : ''
              }`}
              aria-hidden="true"
            />
            <span className="hidden md:inline">المفضلة</span>
            <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded bg-[#F3EDE7] px-1.5 text-xs font-semibold text-[#261F1D]">
              {wishlistCount}
            </span>
          </button>

          {/* Primary Shopping Bag / Cart Button */}
          <button
            type="button"
            onClick={openCart}
            aria-label={`حقيبة التسوق، ${cartItemCount} قطع`}
            className="flex h-10 items-center gap-2 rounded-lg bg-[#9E5E5B] px-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#874C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1D]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">الحقيبة</span>
            <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded bg-white/20 px-1.5 text-xs font-semibold text-white">
              {cartItemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Row (only visible when toggled) */}
      {mobileSearchOpen && (
        <div className="border-t border-[#E5DDD5] bg-[#FAF7F4] px-4 py-3 md:hidden">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#635652]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحثي باسم الفستان، البلوزة، أو القماش..."
              aria-label="ابحثي في المتجر"
              autoFocus
              className="h-11 w-full rounded-lg border border-[#E5DDD5] bg-white pr-9 pl-9 text-sm text-[#261F1D] placeholder:text-[#635652]/70 focus:border-[#9E5E5B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#635652] hover:text-[#261F1D]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
