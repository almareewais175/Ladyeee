import { useEffect, useState } from 'react';
import { ArrowDownLeft, Pencil } from 'lucide-react';
import { CURRENCY_SYMBOL, HERO_BANNER_IMAGE } from '../data/products';
import { useStore } from '../context/StoreContext';

export function HeroSection() {
  const { heroBanner, openHeroBannerModal, storeSettings } = useStore();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [heroBanner.imageUrl]);

  const scrollToCatalog = () => {
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasPromoContent =
    heroBanner.title.trim() !== '' ||
    heroBanner.subtitle.trim() !== '' ||
    heroBanner.ctaText.trim() !== '';

  const showPromoOverlay = heroBanner.showOverlay && hasPromoContent;

  return (
    <section
      id="top"
      className="border-b border-[#E5DDD5] bg-[#FAF7F4]"
      aria-label="الواجهة الرئيسية"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Right Column (RTL Start): Editorial Copy */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="mb-4 text-xs font-medium tracking-wide text-[#9E5E5B]">
            أهلاً بكِ في ليديز ستايل (Ladies Style) · مجموعة ٢٠٢٦
          </p>

          <h1 className="font-display text-balance text-3xl font-bold leading-[1.28] text-[#261F1D] sm:text-4xl lg:text-[2.75rem]">
            أناقة هادئة مصممة لتفاصيل يومكِ
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#635652]">
            تشكيلة منتقاة من الفساتين الحريرية، البلايز الكتانية، والتصاميم
            المفصلة بأقمشة طبيعية وألوان دافئة تمنحكِ حضوراً أنثوياً واثقاً في
            كل مناسبة.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToCatalog}
              className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#9E5E5B] px-7 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#874C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1D]"
            >
              <span>تصفحي المجموعة</span>
              <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Unboxed metadata footer strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#E5DDD5] pt-6 text-xs text-[#635652]">
            <span>أقمشة طبيعية منتقاة</span>
            <span aria-hidden="true">·</span>
            {storeSettings.freeShippingEnabled ? (
              <span>
                شحن مجاني للطلبات فوق{' '}
                <span className="tabular-nums">
                  {storeSettings.freeShippingThreshold} {CURRENCY_SYMBOL}
                </span>
              </span>
            ) : (
              <span>الدفع عند الاستلام</span>
            )}
            <span aria-hidden="true">·</span>
            <span>توصيل للضفة والقدس ومناطق الداخل</span>
          </div>
        </div>

        {/* Left Column (RTL End): Customizable Hero Banner Photography */}
        <div className="lg:col-span-7">
          <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5DDD5] bg-[#F3EDE7] lg:aspect-auto lg:h-full lg:min-h-[420px]">
            {!imageFailed ? (
              <img
                src={heroBanner.imageUrl || HERO_BANNER_IMAGE}
                alt={
                  heroBanner.title ||
                  'صالة عرض ليديز ستايل للأزياء النسائية بتصاميم حريرية وكتانية'
                }
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#F3EDE7] p-8 text-center">
                <p className="font-display text-2xl font-semibold text-[#261F1D]">
                  ليديز ستايل للأزياء النسائية
                </p>
                <p className="mt-2 text-sm text-[#635652]">
                  أقمشة فاخرة وتصاميم عصرية بألوان محايدة دافئة
                </p>
              </div>
            )}

            {/* Optional Promotional Overlay & Scrim */}
            {showPromoOverlay && (
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#261F1D]/85 via-[#261F1D]/40 to-transparent p-6 sm:p-8">
                {heroBanner.title && (
                  <h2 className="font-display text-balance text-2xl font-bold text-white sm:text-3xl">
                    {heroBanner.title}
                  </h2>
                )}
                {heroBanner.subtitle && (
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
                    {heroBanner.subtitle}
                  </p>
                )}
                {heroBanner.ctaText && (
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={scrollToCatalog}
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#9E5E5B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#874C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{heroBanner.ctaText}</span>
                      <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Store-owner Hero Banner Edit Button */}
            <button
              type="button"
              onClick={openHeroBannerModal}
              aria-label="تعديل البانر الرئيسي"
              className="absolute left-3 top-3 z-10 inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-[#FAF7F4]/95 px-3 text-xs font-medium text-[#261F1D] opacity-95 transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B] sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>تعديل البانر الرئيسي</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
