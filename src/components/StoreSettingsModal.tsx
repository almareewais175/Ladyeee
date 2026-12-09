import React, { useEffect, useState } from 'react';
import {
  Check,
  DatabaseBackup,
  Download,
  LayoutTemplate,
  Plus,
  RotateCcw,
  Settings2,
  Tag,
  Trash2,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import { CURRENCY_SYMBOL } from '../data/products';
import {
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_STORE_SETTINGS,
  useStore,
} from '../context/StoreContext';
import { WhatsAppIcon } from './WhatsAppIcon';

export function StoreSettingsModal() {
  const {
    storeSettings,
    isStoreSettingsModalOpen,
    closeStoreSettingsModal,
    updateStoreSettings,
    homepageSections,
    updateHomepageSections,
    promoCodes,
    addPromoCode,
    removePromoCode,
    exportBackupJson,
    importBackupJson,
  } = useStore();

  const [whatsappNumber, setWhatsappNumber] = useState(
    storeSettings.whatsappNumber
  );
  const [westBankFee, setWestBankFee] = useState(
    String(storeSettings.westBankFee)
  );
  const [jerusalemFee, setJerusalemFee] = useState(
    String(storeSettings.jerusalemFee)
  );
  const [interior48Fee, setInterior48Fee] = useState(
    String(storeSettings.interior48Fee)
  );
  const [freeShippingEnabled, setFreeShippingEnabled] = useState(
    storeSettings.freeShippingEnabled
  );
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(
    String(storeSettings.freeShippingThreshold)
  );
  const [announcementMessages, setAnnouncementMessages] = useState<string[]>(
    homepageSections.announcementMessages
  );
  const [newAnnouncementText, setNewAnnouncementText] = useState('');
  const [announcementError, setAnnouncementError] = useState('');
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoPercent, setNewPromoPercent] = useState('');
  const [promoFormError, setPromoFormError] = useState('');
  const [backupMessage, setBackupMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [restoreVersion, setRestoreVersion] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isStoreSettingsModalOpen) return;
    setWhatsappNumber(storeSettings.whatsappNumber);
    setWestBankFee(String(storeSettings.westBankFee));
    setJerusalemFee(String(storeSettings.jerusalemFee));
    setInterior48Fee(String(storeSettings.interior48Fee));
    setFreeShippingEnabled(storeSettings.freeShippingEnabled);
    setFreeShippingThreshold(String(storeSettings.freeShippingThreshold));
    setAnnouncementMessages(homepageSections.announcementMessages);
    setNewAnnouncementText('');
    setAnnouncementError('');
    setNewPromoCode('');
    setNewPromoPercent('');
    setPromoFormError('');
    setError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isStoreSettingsModalOpen, restoreVersion]);

  useEffect(() => {
    if (!isStoreSettingsModalOpen) return;
    setBackupMessage(null);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeStoreSettingsModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isStoreSettingsModalOpen, closeStoreSettingsModal]);

  if (!isStoreSettingsModalOpen) {
    return null;
  }

  const handleAddPromoCode = () => {
    const result = addPromoCode(newPromoCode, Number(newPromoPercent));
    if (!result.ok) {
      setPromoFormError(result.error || 'تعذّر إضافة كود الخصم.');
      return;
    }
    setPromoFormError('');
    setNewPromoCode('');
    setNewPromoPercent('');
  };

  const handleUpdateAnnouncementMessage = (index: number, value: string) => {
    const updated = announcementMessages.map((msg, idx) =>
      idx === index ? value : msg
    );
    setAnnouncementMessages(updated);
    const cleaned = updated.map((msg) => msg.trim()).filter(Boolean);
    updateHomepageSections({ announcementMessages: cleaned });
  };

  const handleAddAnnouncementMessage = () => {
    const trimmed = newAnnouncementText.trim();
    if (!trimmed) {
      setAnnouncementError('يرجى كتابة نص الإعلان قبل الإضافة.');
      return;
    }
    const updated = [...announcementMessages.map((m) => m.trim()).filter(Boolean), trimmed];
    setAnnouncementMessages(updated);
    setNewAnnouncementText('');
    setAnnouncementError('');
    updateHomepageSections({ announcementMessages: updated });
  };

  const handleRemoveAnnouncementMessage = (index: number) => {
    const updated = announcementMessages.filter((_, idx) => idx !== index);
    setAnnouncementMessages(updated);
    const cleaned = updated.map((msg) => msg.trim()).filter(Boolean);
    updateHomepageSections({ announcementMessages: cleaned });
  };

  const handleDownloadBackup = () => {
    try {
      const jsonString = exportBackupJson();
      const blob = new Blob([jsonString], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().slice(0, 10);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ladies-style-backup-${dateStr}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setBackupMessage({
        type: 'success',
        text: 'تم تصدير النسخة الاحتياطية لبيانات المتجر بصيغة JSON بنجاح.',
      });
    } catch {
      setBackupMessage({
        type: 'error',
        text: 'تعذّر تصدير النسخة الاحتياطية.',
      });
    }
  };

  const handleRestoreBackup = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importBackupJson(text);
      if (result.ok) {
        setRestoreVersion((prev) => prev + 1);
        setBackupMessage({
          type: 'success',
          text:
            result.summary ||
            'تمت استعادة جميع بيانات المتجر ومنتجاته بنجاح.',
        });
      } else {
        setBackupMessage({
          type: 'error',
          text: result.error || 'ملف النسخة الاحتياطية غير صالح.',
        });
      }
    } catch {
      setBackupMessage({
        type: 'error',
        text: 'تعذّر قراءة ملف النسخة الاحتياطية.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleRestoreDefaults = () => {
    setWhatsappNumber(DEFAULT_STORE_SETTINGS.whatsappNumber);
    setWestBankFee(String(DEFAULT_STORE_SETTINGS.westBankFee));
    setJerusalemFee(String(DEFAULT_STORE_SETTINGS.jerusalemFee));
    setInterior48Fee(String(DEFAULT_STORE_SETTINGS.interior48Fee));
    setFreeShippingEnabled(DEFAULT_STORE_SETTINGS.freeShippingEnabled);
    setFreeShippingThreshold(
      String(DEFAULT_STORE_SETTINGS.freeShippingThreshold)
    );
    setAnnouncementMessages(DEFAULT_HOMEPAGE_SECTIONS.announcementMessages);
    setNewAnnouncementText('');
    setAnnouncementError('');
    updateHomepageSections(DEFAULT_HOMEPAGE_SECTIONS);
    setError('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = whatsappNumber.replace(/\D/g, '');
    if (digits.length < 9) {
      setError('يرجى إدخال رقم واتساب صالح للمتجر (مثال: 970592401800).');
      return;
    }

    const parsedWestBank = Number(westBankFee);
    const parsedJerusalem = Number(jerusalemFee);
    const parsedInterior = Number(interior48Fee);
    const parsedThreshold = Number(freeShippingThreshold);

    if (
      Number.isNaN(parsedWestBank) ||
      parsedWestBank < 0 ||
      Number.isNaN(parsedJerusalem) ||
      parsedJerusalem < 0 ||
      Number.isNaN(parsedInterior) ||
      parsedInterior < 0
    ) {
      setError('يرجى إدخال أسعار توصيل صحيحة بالشيكل (0 أو أكثر).');
      return;
    }

    if (
      freeShippingEnabled &&
      (Number.isNaN(parsedThreshold) || parsedThreshold <= 0)
    ) {
      setError('يرجى تحديد حد صالح للتوصيل المجاني بالشيكل.');
      return;
    }

    updateStoreSettings({
      whatsappNumber: whatsappNumber.trim(),
      westBankFee: Math.round(parsedWestBank),
      jerusalemFee: Math.round(parsedJerusalem),
      interior48Fee: Math.round(parsedInterior),
      freeShippingEnabled,
      freeShippingThreshold:
        !Number.isNaN(parsedThreshold) && parsedThreshold > 0
          ? Math.round(parsedThreshold)
          : DEFAULT_STORE_SETTINGS.freeShippingThreshold,
    });

    const cleanedMessages = announcementMessages
      .map((msg) => msg.trim())
      .filter(Boolean);

    updateHomepageSections({
      announcementMessages: cleanedMessages,
    });

    closeStoreSettingsModal();
  };

  const sectionToggleItems: {
    key:
      | 'showAnnouncementBar'
      | 'showHeroBanner'
      | 'showNewArrivalsSection'
      | 'showBestSellersSection';
    label: string;
    description: string;
    checked: boolean;
  }[] = [
    {
      key: 'showAnnouncementBar',
      label: 'شريط الإعلانات العلوي',
      description: 'الشريط الترويجي الرفيع أعلى قائمة التنقل.',
      checked: homepageSections.showAnnouncementBar,
    },
    {
      key: 'showHeroBanner',
      label: 'البانر الرئيسي (Hero Banner)',
      description: 'واجهة الترحيب والصورة الرئيسية أعلى الصفحة.',
      checked: homepageSections.showHeroBanner,
    },
    {
      key: 'showNewArrivalsSection',
      label: 'قسم وتبويب "وصل حديثاً"',
      description: 'تبويب عرض القطع المضافة حديثاً في الكتالوج.',
      checked: homepageSections.showNewArrivalsSection,
    },
    {
      key: 'showBestSellersSection',
      label: 'قسم وتبويب "الأكثر مبيعاً"',
      description: 'تبويب عرض القطع الأكثر طلباً في الكتالوج.',
      checked: homepageSections.showBestSellersSection,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#261F1D]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-settings-modal-title"
      onClick={closeStoreSettingsModal}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5DDD5] bg-[#FAF7F4] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD5] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6ECEA] text-[#9E5E5B]">
              <Settings2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#9E5E5B]">
                إدارة متجر ليديز ستايل (Ladies Style)
              </p>
              <h2
                id="store-settings-modal-title"
                className="font-display text-xl font-bold text-[#261F1D]"
              >
                لوحة تحكم صاحب المتجر
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeStoreSettingsModal}
            aria-label="إغلاق لوحة تحكم المتجر"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-[#9E5E5B]/40 bg-[#F6ECEA] px-3.5 py-2.5 text-xs font-medium text-[#874C49]"
            >
              {error}
            </p>
          )}

          {/* 1. Homepage Sections Visibility Control */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4">
            <div className="flex items-center gap-2 border-b border-[#E5DDD5] pb-3">
              <LayoutTemplate
                className="h-4 w-4 text-[#9E5E5B]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-bold text-[#261F1D]">
                  إدارة أقسام الواجهة
                </h3>
                <p className="text-xs text-[#635652]">
                  أظهري أو أخفي أقسام الصفحة الرئيسية بضغطة زر حسب الموسم
                  والعروض.
                </p>
              </div>
            </div>

            <div className="mt-3 divide-y divide-[#E5DDD5]">
              {sectionToggleItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-1"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#261F1D]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#635652]">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.checked}
                    aria-label={item.label}
                    onClick={() =>
                      updateHomepageSections({ [item.key]: !item.checked })
                    }
                    className={`inline-flex h-8 w-20 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold transition-colors ${
                      item.checked
                        ? 'border-[#9E5E5B] bg-[#9E5E5B] text-white'
                        : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652] hover:border-[#261F1D]/40'
                    }`}
                  >
                    {item.checked ? 'ظاهر' : 'مخفي'}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-3 border-t border-[#E5DDD5] pt-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-[#261F1D]">
                    رسائل شريط الإعلانات العلوي
                  </h4>
                  <p className="mt-0.5 text-[11px] text-[#635652]">
                    تتناوب هذه الرسائل تلقائياً أعلى الموقع ويمكن تعديلها أو
                    إضافة رسائل جديدة وحذفها فوراً.
                  </p>
                </div>
                <span className="tabular-nums rounded bg-[#F3EDE7] px-2 py-0.5 text-[11px] font-semibold text-[#261F1D]">
                  {announcementMessages.filter((m) => m.trim()).length} رسائل
                </span>
              </div>

              {announcementMessages.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {announcementMessages.map((msg, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2"
                    >
                      <span className="tabular-nums flex h-8 w-7 shrink-0 items-center justify-center rounded border border-[#E5DDD5] bg-[#FAF7F4] text-xs font-semibold text-[#635652]">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={msg}
                        onChange={(e) =>
                          handleUpdateAnnouncementMessage(index, e.target.value)
                        }
                        aria-label={`نص الإعلان رقم ${index + 1}`}
                        placeholder="أدخلي نص الإعلان..."
                        className="h-9 flex-1 rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-xs text-[#261F1D] focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveAnnouncementMessage(index)}
                        aria-label={`حذف الإعلان رقم ${index + 1}`}
                        className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[#E5DDD5] bg-white px-2.5 text-xs text-[#635652] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">حذف</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 rounded-lg border border-dashed border-[#E5DDD5] bg-[#FAF7F4] px-3 py-2.5 text-xs text-[#635652]">
                  لا توجد رسائل حالياً في شريط الإعلانات. أضيفي رسالة جديدة
                  أدناه.
                </p>
              )}

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  id="new-announcement-message"
                  type="text"
                  value={newAnnouncementText}
                  onChange={(e) => {
                    setNewAnnouncementText(e.target.value);
                    if (announcementError) setAnnouncementError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddAnnouncementMessage();
                    }
                  }}
                  placeholder="أضيفي رسالة إعلانية جديدة (مثال: خصم 15% على الفساتين 👗)..."
                  aria-label="إضافة رسالة إعلانية جديدة"
                  className="h-9 flex-1 rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-xs text-[#261F1D] focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddAnnouncementMessage}
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#9E5E5B] bg-[#F6ECEA] px-3.5 text-xs font-semibold text-[#9E5E5B] transition-colors hover:bg-[#9E5E5B] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>إضافة رسالة</span>
                </button>
              </div>

              {announcementError && (
                <p
                  role="alert"
                  className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700"
                >
                  {announcementError}
                </p>
              )}
            </div>
          </div>

          {/* 2. Store WhatsApp Number */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4">
            <div className="flex items-center gap-2">
              <WhatsAppIcon className="h-4 w-4 text-[#1D7A58]" />
              <label
                htmlFor="store-whatsapp-number"
                className="text-sm font-bold text-[#261F1D]"
              >
                رقم واتساب المتجر لاستقبال الطلبات
              </label>
            </div>
            <p className="mt-1 text-xs text-[#635652]">
              أدخلي الرقم بالمفتاح الدولي (مثال: 970592401800) أو الرقم المحلي
              (059XXXXXXX).
            </p>
            <input
              id="store-whatsapp-number"
              type="tel"
              dir="ltr"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="970592401800"
              className="mt-3 h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-right text-sm text-[#261F1D] tabular-nums focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
            />
          </div>

          {/* 3. Delivery Fees by Region */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4">
            <div className="flex items-center gap-2 border-b border-[#E5DDD5] pb-3">
              <Truck className="h-4 w-4 text-[#9E5E5B]" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#261F1D]">
                أسعار التوصيل التلقائية حسب المنطقة ({CURRENCY_SYMBOL})
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="fee-west-bank"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  الضفة الغربية ({CURRENCY_SYMBOL})
                </label>
                <input
                  id="fee-west-bank"
                  type="number"
                  min={0}
                  step={1}
                  value={westBankFee}
                  onChange={(e) => setWestBankFee(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] tabular-nums focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="fee-jerusalem"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  القدس وضواحيها ({CURRENCY_SYMBOL})
                </label>
                <input
                  id="fee-jerusalem"
                  type="number"
                  min={0}
                  step={1}
                  value={jerusalemFee}
                  onChange={(e) => setJerusalemFee(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] tabular-nums focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="fee-interior"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  مناطق الداخل الـ 48 ({CURRENCY_SYMBOL})
                </label>
                <input
                  id="fee-interior"
                  type="number"
                  min={0}
                  step={1}
                  value={interior48Fee}
                  onChange={(e) => setInterior48Fee(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] tabular-nums focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Optional Free Shipping Threshold */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD5] pt-3">
              <div>
                <h4 className="text-xs font-bold text-[#261F1D]">
                  تفعيل التوصيل المجاني الاختياري
                </h4>
                <p className="mt-0.5 text-[11px] text-[#635652]">
                  يصبح التوصيل مجانياً تلقائياً إذا تجاوز المجموع الحد المحدد.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={freeShippingEnabled}
                onClick={() => setFreeShippingEnabled((prev) => !prev)}
                className={`inline-flex h-8 items-center rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  freeShippingEnabled
                    ? 'border-[#9E5E5B] bg-[#9E5E5B] text-white'
                    : 'border-[#E5DDD5] bg-[#FAF7F4] text-[#635652]'
                }`}
              >
                {freeShippingEnabled ? 'مُفعّل' : 'غير مُفعّل'}
              </button>
            </div>

            {freeShippingEnabled && (
              <div className="mt-3">
                <label
                  htmlFor="free-shipping-threshold"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  الحد الأدنى للطلب للحصول على توصيل مجاني ({CURRENCY_SYMBOL})
                </label>
                <input
                  id="free-shipping-threshold"
                  type="number"
                  min={1}
                  step={10}
                  value={freeShippingThreshold}
                  onChange={(e) => setFreeShippingThreshold(e.target.value)}
                  className="h-10 w-full max-w-xs rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] tabular-nums focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* 4. Promo Codes Management */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4">
            <div className="flex items-center gap-2 border-b border-[#E5DDD5] pb-3">
              <Tag className="h-4 w-4 text-[#9E5E5B]" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#261F1D]">
                  إدارة أكواد الخصم (الكوبونات)
                </h3>
                <p className="text-xs text-[#635652]">
                  أضيفي أكواد خصم مئوية للزبونات أو احذفي الأكواد المنتهية.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-5">
                <label
                  htmlFor="new-promo-code"
                  className="mb-1 block text-xs font-medium text-[#261F1D]"
                >
                  اسم الكود
                </label>
                <input
                  id="new-promo-code"
                  type="text"
                  dir="ltr"
                  value={newPromoCode}
                  onChange={(e) => {
                    setNewPromoCode(e.target.value);
                    if (promoFormError) setPromoFormError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddPromoCode();
                    }
                  }}
                  placeholder="STYLE15"
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-right text-sm uppercase text-[#261F1D] focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="new-promo-percent"
                  className="mb-1 block text-xs font-medium text-[#261F1D]"
                >
                  نسبة الخصم (%)
                </label>
                <input
                  id="new-promo-percent"
                  type="number"
                  min={1}
                  max={100}
                  step={1}
                  value={newPromoPercent}
                  onChange={(e) => {
                    setNewPromoPercent(e.target.value);
                    if (promoFormError) setPromoFormError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddPromoCode();
                    }
                  }}
                  placeholder="15"
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] tabular-nums focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={handleAddPromoCode}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-[#9E5E5B] bg-[#F6ECEA] px-3 text-xs font-semibold text-[#9E5E5B] transition-colors hover:bg-[#9E5E5B] hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>إضافة كود</span>
                </button>
              </div>
            </div>

            {promoFormError && (
              <p
                role="alert"
                className="mt-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {promoFormError}
              </p>
            )}

            {promoCodes.length > 0 ? (
              <ul className="mt-4 divide-y divide-[#E5DDD5] rounded-lg border border-[#E5DDD5] bg-[#FAF7F4]">
                {promoCodes.map((promo) => (
                  <li
                    key={promo.code}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3 text-xs">
                      <span
                        dir="ltr"
                        className="rounded border border-[#E5DDD5] bg-white px-2 py-0.5 font-mono font-bold text-[#261F1D]"
                      >
                        {promo.code}
                      </span>
                      <span className="tabular-nums font-medium text-[#1D7A58]">
                        خصم {promo.discountPercent}%
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removePromoCode(promo.code)}
                      aria-label={`حذف كود الخصم ${promo.code}`}
                      className="inline-flex h-8 items-center gap-1 rounded px-2 text-xs text-[#635652] transition-colors hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>حذف</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-[#635652]">
                لا توجد أكواد خصم فعالة حالياً.
              </p>
            )}
          </div>

          {/* 5. Store Data Backup (Export / Restore JSON) */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4">
            <div className="flex items-center gap-2 border-b border-[#E5DDD5] pb-3">
              <DatabaseBackup
                className="h-4 w-4 text-[#9E5E5B]"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-bold text-[#261F1D]">
                  النسخ الاحتياطي للبيانات (Backup JSON)
                </h3>
                <p className="text-xs text-[#635652]">
                  احفظي نسخة كاملة من المنتجات والصور وإعدادات البانر والكوبونات
                  والتوصيل، أو استعيديها في أي وقت.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#261F1D] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#3A312E]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>تصدير نسخة احتياطية (Download Backup)</span>
              </button>

              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#9E5E5B] bg-white px-4 text-xs font-semibold text-[#9E5E5B] transition-colors hover:bg-[#F6ECEA]">
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>استيراد نسخة احتياطية (Restore Backup)</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleRestoreBackup}
                  className="sr-only"
                />
              </label>
            </div>

            {backupMessage && (
              <p
                role="status"
                className={`mt-3 rounded-lg border px-3 py-2 text-xs font-medium ${
                  backupMessage.type === 'success'
                    ? 'border-[#1D7A58]/30 bg-[#EAF5F0] text-[#1D7A58]'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {backupMessage.text}
              </p>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD5] pt-5">
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-white px-4 text-xs font-medium text-[#635652] transition-colors hover:border-[#261F1D]/40 hover:text-[#261F1D]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>استعادة الإعدادات الافتراضية</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={closeStoreSettingsModal}
                className="h-10 rounded-lg border border-[#E5DDD5] bg-white px-5 text-sm font-medium text-[#635652] transition-colors hover:border-[#261F1D]/40 hover:text-[#261F1D]"
              >
                إغلاق
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#9E5E5B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#874C49]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>حفظ الإعدادات</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
