/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnnouncementBar } from './components/AnnouncementBar';
import { CartDrawer } from './components/CartDrawer';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBannerModal } from './components/HeroBannerModal';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductFormModal } from './components/ProductFormModal';
import { ProductGrid } from './components/ProductGrid';
import { SizeGuideModal } from './components/SizeGuideModal';
import { StoreSettingsModal } from './components/StoreSettingsModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider, useStore } from './context/StoreContext';

function StorefrontShell() {
  const { homepageSections } = useStore();

  return (
    <div
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#FAF7F4] text-[#261F1D] flex flex-col"
    >
      <AnnouncementBar />

      <Header />

      <main className="flex-1">
        {homepageSections.showHeroBanner && <HeroSection />}
        <ProductGrid />
        <CraftsmanshipSection />
      </main>

      <Footer />

      {/* Interactive Overlays */}
      <ProductDetailModal />
      <SizeGuideModal />
      <ProductFormModal />
      <HeroBannerModal />
      <StoreSettingsModal />
      <WishlistDrawer />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
