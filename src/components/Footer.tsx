import { STORE_CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { CategoryId } from '../types/store';
import {
  formatWhatsAppDisplay,
  normalizeWhatsAppNumber,
} from '../utils/whatsappCheckout';

export function Footer() {
  const { setSelectedCategory, storeSettings } = useStore();
  const normalizedWhatsApp = normalizeWhatsAppNumber(
    storeSettings.whatsappNumber
  );
  const displayWhatsApp = formatWhatsAppDisplay(storeSettings.whatsappNumber);

  const handleCategoryJump = (id: CategoryId) => {
    setSelectedCategory(id);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[#E5DDD5] bg-[#FAF7F4]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-display text-xl font-bold text-[#261F1D]">
              ليديز ستايل{' '}
              <span className="text-sm font-medium text-[#635652]">
                (Ladies Style)
              </span>
            </span>
            <p className="mt-1 text-xs text-[#635652]">
              متجر ملابس نسائية في فلسطين · توصيل إلى الضفة الغربية، القدس
              وضواحيها، ومناطق الداخل (الـ 48)
            </p>
          </div>

          <nav
            aria-label="روابط الفئات في التذييل"
            className="flex flex-wrap items-center gap-5 text-sm text-[#635652]"
          >
            {STORE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryJump(category.id)}
                className="whitespace-nowrap transition-colors hover:text-[#9E5E5B]"
              >
                {category.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-[#E5DDD5] pt-6 text-xs text-[#635652] sm:flex-row sm:items-center sm:justify-between">
          <p>
            خدمة العملاء والطلبات (واتساب):{' '}
            <a
              href={`https://wa.me/${normalizedWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="tabular-nums font-medium text-[#261F1D] transition-colors hover:text-[#1D7A58]"
            >
              {displayWhatsApp}
            </a>
          </p>
          <p>© ٢٠٢٦ ليديز ستايل (Ladies Style). جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
