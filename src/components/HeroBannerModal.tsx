import React, { useEffect, useState } from 'react';
import {
  ArrowDownLeft,
  Check,
  Image as ImageIcon,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/products';
import { useStore } from '../context/StoreContext';
import { readImageFileAsDataUrl } from '../utils/imageUpload';

export function HeroBannerModal() {
  const {
    heroBanner,
    isHeroBannerModalOpen,
    closeHeroBannerModal,
    updateHeroBanner,
  } = useStore();

  const [imageUrl, setImageUrl] = useState(heroBanner.imageUrl);
  const [title, setTitle] = useState(heroBanner.title);
  const [subtitle, setSubtitle] = useState(heroBanner.subtitle);
  const [ctaText, setCtaText] = useState(heroBanner.ctaText);
  const [showOverlay, setShowOverlay] = useState(heroBanner.showOverlay);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isHeroBannerModalOpen) return;
    setImageUrl(heroBanner.imageUrl);
    setTitle(heroBanner.title);
    setSubtitle(heroBanner.subtitle);
    setCtaText(heroBanner.ctaText);
    setShowOverlay(heroBanner.showOverlay);
    setError('');
    setUploading(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeHeroBannerModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isHeroBannerModalOpen, heroBanner, closeHeroBannerModal]);

  if (!isHeroBannerModalOpen) {
    return null;
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const dataUrl = await readImageFileAsDataUrl(file, 1440);
      setImageUrl(dataUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'تعذّر قراءة صورة البانر من الجهاز.'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleRestoreDefaultImage = () => {
    setImageUrl(HERO_BANNER_IMAGE);
    setError('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateHeroBanner({
      imageUrl: imageUrl || HERO_BANNER_IMAGE,
      title: title.trim(),
      subtitle: subtitle.trim(),
      ctaText: ctaText.trim(),
      showOverlay,
    });
    closeHeroBannerModal();
  };

  const hasPromoContent =
    title.trim() !== '' || subtitle.trim() !== '' || ctaText.trim() !== '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#261F1D]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hero-banner-modal-title"
      onClick={closeHeroBannerModal}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5DDD5] bg-[#FAF7F4] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD5] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6ECEA] text-[#9E5E5B]">
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#9E5E5B]">
                لوحة تحكم متجر ليديز ستايل
              </p>
              <h2
                id="hero-banner-modal-title"
                className="font-display text-xl font-bold text-[#261F1D]"
              >
                تعديل واجهة المتجر / البانر الرئيسي
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeHeroBannerModal}
            aria-label="إغلاق إعدادات البانر الرئيسي"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-[#9E5E5B]/40 bg-[#F6ECEA] px-3.5 py-2.5 text-xs font-medium text-[#874C49]"
            >
              {error}
            </p>
          )}

          {/* Live Banner Preview */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#261F1D]">
                معاينة البانر الرئيسي
              </span>
              <span className="text-[11px] text-[#635652]">
                {showOverlay
                  ? 'الوضع: عرض النصوص فوق الصورة'
                  : 'الوضع: عرض الصورة فقط'}
              </span>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E5DDD5] bg-[#F3EDE7]">
              <img
                src={imageUrl || HERO_BANNER_IMAGE}
                alt="معاينة البانر الرئيسي لمتجر ليديز ستايل"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />

              {showOverlay && hasPromoContent && (
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#261F1D]/85 via-[#261F1D]/40 to-transparent p-5 sm:p-7">
                  {title.trim() && (
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {title.trim()}
                    </h3>
                  )}
                  {subtitle.trim() && (
                    <p className="mt-1.5 max-w-lg text-xs text-white/90 sm:text-sm">
                      {subtitle.trim()}
                    </p>
                  )}
                  {ctaText.trim() && (
                    <div className="mt-4">
                      <span className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#9E5E5B] px-5 text-xs font-semibold text-white">
                        <span>{ctaText.trim()}</span>
                        <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Upload & Restore Default Buttons */}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#9E5E5B] bg-white px-4 text-xs font-semibold text-[#9E5E5B] transition-colors hover:bg-[#F6ECEA]">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>
                  {uploading ? 'جاري تحميل الصورة...' : 'رفع صورة جديدة للبانر'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>

              <button
                type="button"
                onClick={handleRestoreDefaultImage}
                disabled={imageUrl === HERO_BANNER_IMAGE}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#E5DDD5] bg-white px-4 text-xs font-medium text-[#635652] transition-colors hover:border-[#261F1D]/40 hover:text-[#261F1D] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>استعادة الصورة الافتراضية</span>
              </button>
            </div>
          </div>

          {/* Promotional Overlay Settings */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD5] pb-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#261F1D]">
                  خيارات النصوص الترويجية فوق البانر (اختيارية)
                </h3>
                <p className="mt-0.5 text-xs text-[#635652]">
                  يمكنكِ ترك الحقول فارغة إذا كانت الصورة المرفوعة تحتوي على
                  تصميم ونصوص جاهزة.
                </p>
              </div>

              {/* Overlay Toggle Switch */}
              <div
                className="inline-flex rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] p-1"
                role="group"
                aria-label="نمط عرض البانر"
              >
                <button
                  type="button"
                  onClick={() => setShowOverlay(false)}
                  aria-pressed={!showOverlay}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    !showOverlay
                      ? 'bg-[#261F1D] text-white'
                      : 'text-[#635652] hover:text-[#261F1D]'
                  }`}
                >
                  عرض الصورة فقط
                </button>
                <button
                  type="button"
                  onClick={() => setShowOverlay(true)}
                  aria-pressed={showOverlay}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    showOverlay
                      ? 'bg-[#9E5E5B] text-white'
                      : 'text-[#635652] hover:text-[#261F1D]'
                  }`}
                >
                  عرض النصوص فوق الصورة
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="hero-promo-title"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  العنوان الرئيسي للعرض (اختياري)
                </label>
                <input
                  id="hero-promo-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!showOverlay && e.target.value.trim()) {
                      setShowOverlay(true);
                    }
                  }}
                  placeholder="مثال: عروض البلاك فرايدي أو تشكيلة الشتاء الجديدة"
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="hero-promo-cta"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  نص الزر (اختياري)
                </label>
                <input
                  id="hero-promo-cta"
                  type="text"
                  value={ctaText}
                  onChange={(e) => {
                    setCtaText(e.target.value);
                    if (!showOverlay && e.target.value.trim()) {
                      setShowOverlay(true);
                    }
                  }}
                  placeholder="مثال: تسوقي الآن"
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="hero-promo-subtitle"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  نص فرعي قصير (اختياري)
                </label>
                <input
                  id="hero-promo-subtitle"
                  type="text"
                  value={subtitle}
                  onChange={(e) => {
                    setSubtitle(e.target.value);
                    if (!showOverlay && e.target.value.trim()) {
                      setShowOverlay(true);
                    }
                  }}
                  placeholder="مثال: خصومات تصل لغاية 50% على جميع القطع"
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E5DDD5] pt-5">
            <button
              type="button"
              onClick={closeHeroBannerModal}
              className="h-10 rounded-lg border border-[#E5DDD5] bg-white px-5 text-sm font-medium text-[#635652] transition-colors hover:border-[#261F1D]/40 hover:text-[#261F1D]"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#9E5E5B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#874C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1D]"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>حفظ البانر</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
