import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { CURRENCY_SYMBOL } from '../data/products';
import { useStore } from '../context/StoreContext';
import { DeliveryRegionId, OrderConfirmation } from '../types/store';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from '../utils/whatsappCheckout';
import { AtelierIllustration } from './AtelierIllustration';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartItemCount,
    cartSubtotal,
    appliedPromo,
    applyPromoCode,
    clearPromoCode,
    discountAmount,
    deliveryRegions,
    selectedDeliveryRegion,
    setSelectedDeliveryRegion,
    isFreeShippingActive,
    shippingFee,
    cartTotal,
    remainingForFreeShipping,
    storeSettings,
    openSizeGuide,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  useEffect(() => {
    if (!isCartOpen) {
      setFormError('');
      setPromoError('');
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) {
    return null;
  }

  const selectedRegionOption = deliveryRegions.find(
    (region) => region.id === selectedDeliveryRegion
  );

  const handleApplyPromo = () => {
    const result = applyPromoCode(promoInput);
    if (!result.ok) {
      setPromoError(result.error || 'كود الخصم غير صالح أو منتهي الصلاحية.');
      return;
    }
    setPromoError('');
    setPromoInput('');
  };

  const handleRemovePromo = () => {
    clearPromoCode();
    setPromoError('');
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      setFormError('حقيبة التسوق فارغة، يرجى إضافة قطعة واحدة على الأقل.');
      return;
    }

    if (!selectedDeliveryRegion || !selectedRegionOption) {
      setFormError('يرجى اختيار منطقة التوصيل لحساب التكلفة النهائية.');
      return;
    }

    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !customerAddress.trim()
    ) {
      setFormError(
        'يرجى تعبئة الاسم الكامل ورقم الهاتف والعنوان التفصيلي لإتمام الطلب.'
      );
      return;
    }

    const orderNum = String(Math.floor(1000 + Math.random() * 9000));
    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = customerAddress.trim();
    const trimmedNotes = customerNotes.trim();

    const message = buildWhatsAppOrderMessage({
      orderNumber: orderNum,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      regionLabel: selectedRegionOption.label,
      address: trimmedAddress,
      notes: trimmedNotes || undefined,
      items: cart,
      subtotal: cartSubtotal,
      promoCode: appliedPromo?.code,
      discountPercent: appliedPromo?.discountPercent,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      deliveryFee: shippingFee,
      totalAmount: cartTotal,
    });

    const whatsappUrl = buildWhatsAppOrderUrl(
      storeSettings.whatsappNumber,
      message
    );

    // Trigger external WhatsApp URL cleanly via anchor element in user gesture context
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setConfirmation({
      orderNumber: orderNum,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      regionLabel: selectedRegionOption.label,
      address: trimmedAddress,
      notes: trimmedNotes || undefined,
      subtotal: cartSubtotal,
      promoCode: appliedPromo?.code,
      discountPercent: appliedPromo?.discountPercent,
      discountAmount: discountAmount > 0 ? discountAmount : undefined,
      deliveryFee: shippingFee,
      totalAmount: cartTotal,
      itemCount: cartItemCount,
      whatsappUrl,
      paymentMethod: 'cod',
    });

    clearCart();
    setFormError('');
    setPromoError('');
    setPromoInput('');
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCustomerNotes('');
    setSelectedDeliveryRegion('');
  };

  const handleCloseDrawer = () => {
    setConfirmation(null);
    setFormError('');
    setPromoError('');
    closeCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#261F1D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="حقيبة التسوق وإتمام الطلب"
      onClick={handleCloseDrawer}
    >
      {/* Slide-over drawer anchored at RTL trailing edge */}
      <aside
        className="flex h-full w-full max-w-lg flex-col border-r border-[#E5DDD5] bg-[#FAF7F4]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5DDD5] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#9E5E5B]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#261F1D]">
              حقيبة التسوق
            </h2>
            {cartItemCount > 0 && (
              <span className="tabular-nums text-sm text-[#635652]">
                ({cartItemCount})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="إغلاق حقيبة التسوق"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {confirmation ? (
            <div className="flex h-full flex-col items-center justify-center py-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF5F0] text-[#1D7A58]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#261F1D]">
                شكراً لكِ {confirmation.customerName}، تم تجهيز طلبكِ بنجاح
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#635652]">
                تم فتح محادثة واتساب لإرسال تفاصيل طلبكِ رقم{' '}
                <span className="tabular-nums font-bold text-[#261F1D]">
                  #{confirmation.orderNumber}
                </span>{' '}
                مباشرة إلى إدارة متجر ليديز ستايل (Ladies Style).
              </p>

              <div className="mt-5 w-full rounded-xl border border-[#E5DDD5] bg-white p-5 text-right text-sm">
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#635652]">منطقة التوصيل</span>
                  <span className="font-medium text-[#261F1D]">
                    {confirmation.regionLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#635652]">العنوان</span>
                  <span className="max-w-[60%] truncate font-medium text-[#261F1D]">
                    {confirmation.address}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#635652]">عدد القطع</span>
                  <span className="tabular-nums font-semibold text-[#261F1D]">
                    {confirmation.itemCount}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#635652]">المجموع الفرعي</span>
                  <span className="tabular-nums font-medium text-[#261F1D]">
                    {confirmation.subtotal} {CURRENCY_SYMBOL}
                  </span>
                </div>
                {confirmation.promoCode &&
                  confirmation.discountAmount &&
                  confirmation.discountAmount > 0 && (
                    <div className="flex items-center justify-between py-1.5 text-[#1D7A58]">
                      <span>
                        كود الخصم ({confirmation.promoCode} ·{' '}
                        {confirmation.discountPercent}%)
                      </span>
                      <span className="tabular-nums font-semibold">
                        -{confirmation.discountAmount} {CURRENCY_SYMBOL}
                      </span>
                    </div>
                  )}
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#635652]">التوصيل</span>
                  <span className="tabular-nums font-medium text-[#261F1D]">
                    {confirmation.deliveryFee === 0
                      ? 'مجاني'
                      : `${confirmation.deliveryFee} ${CURRENCY_SYMBOL}`}
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-[#635652]">طريقة الدفع</span>
                  <span className="font-medium text-[#261F1D]">
                    الدفع عند الاستلام
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#E5DDD5] pt-3">
                  <span className="font-bold text-[#261F1D]">
                    المجموع الكلي النهائي
                  </span>
                  <span className="tabular-nums text-base font-bold text-[#9E5E5B]">
                    {confirmation.totalAmount} {CURRENCY_SYMBOL}
                  </span>
                </div>
              </div>

              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#1D7A58] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#166246]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>فتح محادثة واتساب لإرسال الطلب</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-3 h-10 w-full rounded-lg border border-[#E5DDD5] bg-white text-sm font-medium text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
              >
                متابعة التسوق
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EDE7] text-[#9E5E5B]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-[#261F1D]">
                حقيبة التسوق فارغة
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#635652]">
                استعرضي تشكيلتنا المختارة من الفساتين والبلايز وأضيفي ما يناسب
                ذوقكِ.
              </p>
              <button
                type="button"
                onClick={handleCloseDrawer}
                className="mt-6 h-10 rounded-lg bg-[#9E5E5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#874C49]"
              >
                تصفحي القطع
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Shipping Banner & Size Guide Link */}
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E5DDD5] bg-white px-4 py-2.5 text-xs text-[#635652]">
                <div>
                  {storeSettings.freeShippingEnabled ? (
                    remainingForFreeShipping === 0 ? (
                      <span className="font-medium text-[#1D7A58]">
                        تم تفعيل التوصيل المجاني لطلبكِ
                      </span>
                    ) : (
                      <span>
                        أضيفي بقيمة{' '}
                        <strong className="tabular-nums font-semibold text-[#261F1D]">
                          {remainingForFreeShipping} {CURRENCY_SYMBOL}
                        </strong>{' '}
                        للحصول على توصيل مجاني
                      </span>
                    )
                  ) : (
                    <span>الدفع عند الاستلام · توصيل سريع لجميع المناطق</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={openSizeGuide}
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#9E5E5B] hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>دليل المقاسات</span>
                </button>
              </div>

              {/* Cart Items List */}
              <ul className="divide-y divide-[#E5DDD5] rounded-xl border border-[#E5DDD5] bg-white px-4">
                {cart.map((item) => (
                  <li key={item.key} className="flex gap-3.5 py-4">
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-[#E5DDD5] bg-[#F3EDE7]">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={`${item.product.title} - ${item.colorName}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <AtelierIllustration
                          variant={item.product.illustrationVariant}
                          colorHex={item.colorHex}
                          colorName={item.colorName}
                          fabric={item.product.fabric}
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[#261F1D]">
                            {item.product.title}
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#635652]">
                            <span>
                              المقاس:{' '}
                              <span className="font-medium text-[#261F1D]">
                                {item.size}
                              </span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              aria-hidden="true"
                              className="inline-block h-2.5 w-2.5 rounded-full border border-[#261F1D]/20"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            <span>{item.colorName}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`حذف ${item.product.title} من الحقيبة`}
                          className="rounded p-1 text-[#635652] transition-colors hover:bg-[#F3EDE7] hover:text-[#9E5E5B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="inline-flex h-8 items-center rounded-md border border-[#E5DDD5] bg-[#FAF7F4]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="إنقاص الكمية"
                            className="flex h-full w-8 items-center justify-center text-[#635652] hover:text-[#261F1D]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#261F1D]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="زيادة الكمية"
                            className="flex h-full w-8 items-center justify-center text-[#635652] hover:text-[#261F1D]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <p className="tabular-nums text-sm font-bold text-[#261F1D]">
                          {item.product.price * item.quantity} {CURRENCY_SYMBOL}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* 1. Automatic Delivery Calculator & Order Summary */}
              <div className="rounded-xl border border-[#E5DDD5] bg-white p-4">
                <div className="flex items-center gap-2 border-b border-[#E5DDD5] pb-3">
                  <MapPin
                    className="h-4 w-4 text-[#9E5E5B]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-sm font-bold text-[#261F1D]">
                    حاسبة التوصيل وملخص المبالغ
                  </h3>
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="delivery-region-select"
                    className="mb-1.5 block text-xs font-semibold text-[#261F1D]"
                  >
                    منطقة التوصيل <span className="text-[#9E5E5B]">*</span>
                  </label>
                  <select
                    id="delivery-region-select"
                    required
                    value={selectedDeliveryRegion}
                    onChange={(e) => {
                      setSelectedDeliveryRegion(
                        e.target.value as DeliveryRegionId | ''
                      );
                      if (formError) setFormError('');
                    }}
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                  >
                    <option value="">-- اختاري منطقة التوصيل --</option>
                    {deliveryRegions.map((region) => (
                      <option key={region.id} value={region.id}>
                        {region.label} ({region.fee} {CURRENCY_SYMBOL})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Promo Code Input above Order Summary */}
                <div className="mt-4 border-t border-[#E5DDD5] pt-3.5">
                  <label
                    htmlFor="cart-promo-input"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#261F1D]"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#9E5E5B]" aria-hidden="true" />
                    <span>هل لديكِ كود خصم؟</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="cart-promo-input"
                      type="text"
                      dir="ltr"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleApplyPromo();
                        }
                      }}
                      placeholder="LADIES10"
                      className="h-9 flex-1 rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-right text-xs font-medium uppercase text-[#261F1D] placeholder:text-[#635652]/60 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="h-9 shrink-0 rounded-lg bg-[#261F1D] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#3A312E]"
                    >
                      تطبيق الكود
                    </button>
                  </div>
                  {promoError && (
                    <p
                      role="alert"
                      className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700"
                    >
                      {promoError}
                    </p>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#E5DDD5] pt-3 text-sm">
                  <div className="flex items-center justify-between text-[#635652]">
                    <span>المجموع الفرعي للمنتجات</span>
                    <span className="tabular-nums font-medium text-[#261F1D]">
                      {cartSubtotal} {CURRENCY_SYMBOL}
                    </span>
                  </div>

                  {appliedPromo && discountAmount > 0 && (
                    <div className="flex items-center justify-between gap-2 text-[#1D7A58]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">
                          الخصم ({appliedPromo.code} · {appliedPromo.discountPercent}
                          %)
                        </span>
                        <button
                          type="button"
                          onClick={handleRemovePromo}
                          className="inline-flex items-center gap-0.5 rounded border border-red-200 bg-red-50 px-1.5 py-0.5 text-[11px] font-medium text-red-700 transition-colors hover:bg-red-100"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                          <span>إزالة الكود</span>
                        </button>
                      </div>
                      <span className="tabular-nums font-semibold">
                        -{discountAmount} {CURRENCY_SYMBOL}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[#635652]">
                    <span>
                      تكلفة التوصيل
                      {selectedRegionOption
                        ? ` (${selectedRegionOption.label})`
                        : ''}
                    </span>
                    {!selectedDeliveryRegion ? (
                      <span className="text-xs font-medium text-[#9E5E5B]">
                        اختاري المنطقة
                      </span>
                    ) : isFreeShippingActive ? (
                      <span className="font-semibold text-[#1D7A58]">
                        مجاني
                      </span>
                    ) : (
                      <span className="tabular-nums font-medium text-[#261F1D]">
                        {shippingFee} {CURRENCY_SYMBOL}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E5DDD5] pt-2.5 text-base font-bold text-[#261F1D]">
                    <span>المجموع الكلي النهائي</span>
                    <span className="tabular-nums text-[#9E5E5B]">
                      {cartTotal} {CURRENCY_SYMBOL}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Customer Checkout Form (Cash on Delivery via WhatsApp) */}
              <form
                id="whatsapp-checkout-form"
                onSubmit={handleWhatsAppCheckout}
                noValidate
                className="space-y-3.5 rounded-xl border border-[#E5DDD5] bg-white p-4"
              >
                <div className="flex items-center justify-between border-b border-[#E5DDD5] pb-3">
                  <h3 className="font-display text-sm font-bold text-[#261F1D]">
                    بيانات الزبونة لإتمام الطلب
                  </h3>
                  <span className="text-[11px] font-medium text-[#635652]">
                    الدفع عند الاستلام
                  </span>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#9E5E5B]/40 bg-[#F6ECEA] px-3 py-2 text-xs font-medium text-[#874C49]"
                  >
                    {formError}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1 block text-xs font-medium text-[#261F1D]"
                  >
                    الاسم الكامل للزبونة <span className="text-[#9E5E5B]">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: سارة محمود الخطيب"
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1 block text-xs font-medium text-[#261F1D]"
                  >
                    رقم الهاتف / الواتساب <span className="text-[#9E5E5B]">*</span>
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+970 59 XXX XXXX"
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-right text-sm text-[#261F1D] tabular-nums placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="mb-1 block text-xs font-medium text-[#261F1D]"
                  >
                    المدينة / القرية والعنوان التفصيلي{' '}
                    <span className="text-[#9E5E5B]">*</span>
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="مثال: جنين، رام الله، نابلس، الخليل، القدس، الناصرة — اسم الحي والشارع"
                    className="w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] p-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="mb-1 block text-xs font-medium text-[#261F1D]"
                  >
                    ملاحظات إضافية على الطلب (اختياري)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="مثال: التواصل قبل التوصيل بنصف ساعة"
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-[#FAF7F4] px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:bg-white focus:outline-none"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        {cart.length > 0 && !confirmation && (
          <div className="border-t border-[#E5DDD5] bg-white px-5 py-4 sm:px-6">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="font-medium text-[#635652]">
                الإجمالي النهائي ({cartItemCount}{' '}
                {cartItemCount === 1 ? 'قطعة' : 'قطع'})
              </span>
              <span className="tabular-nums text-base font-bold text-[#9E5E5B]">
                {cartTotal} {CURRENCY_SYMBOL}
              </span>
            </div>

            <button
              type="submit"
              form="whatsapp-checkout-form"
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#1D7A58] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#166246] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D7A58]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>إتمام الطلب عبر واتساب</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
