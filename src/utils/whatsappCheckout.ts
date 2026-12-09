import { CURRENCY_SYMBOL } from '../data/products';
import { CartItem } from '../types/store';

/**
 * Normalizes a phone number into digits suitable for https://wa.me/<number>.
 * Converts local Palestinian formats like 059XXXXXXX or +97059XXXXXXX into 97059XXXXXXX.
 */
export function normalizeWhatsAppNumber(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (!digits) {
    return '970592401800';
  }
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length >= 9 && digits.length <= 10) {
    digits = `970${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Formats a normalized WhatsApp number for clean LTR display (e.g. +970 59 240 1800).
 */
export function formatWhatsAppDisplay(raw: string): string {
  const digits = normalizeWhatsAppNumber(raw);
  if (digits.startsWith('970') && digits.length === 12) {
    return `+970 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  if (digits.startsWith('972') && digits.length === 12) {
    return `+972 ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return `+${digits}`;
}

export interface WhatsAppOrderMessageInput {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  regionLabel: string;
  address: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  promoCode?: string;
  discountPercent?: number;
  discountAmount?: number;
  deliveryFee: number;
  totalAmount: number;
}

/**
 * Builds a structured Arabic order message for WhatsApp checkout.
 */
export function buildWhatsAppOrderMessage(
  input: WhatsAppOrderMessageInput
): string {
  const lines: string[] = [
    'مرحباً، طلب جديد من متجر ليديز ستايل (Ladies Style)',
    `رقم الطلب: #${input.orderNumber}`,
    '',
    'بيانات الزبونة:',
    `- الاسم الكامل: ${input.customerName}`,
    `- رقم الهاتف / الواتساب: ${input.customerPhone}`,
    `- منطقة التوصيل: ${input.regionLabel}`,
    `- المدينة والعنوان: ${input.address}`,
  ];

  if (input.notes && input.notes.trim() !== '') {
    lines.push(`- ملاحظات إضافية: ${input.notes.trim()}`);
  }

  lines.push('', 'المنتجات المطلوبة:');

  input.items.forEach((item, index) => {
    const unitPrice = item.product.price;
    const lineTotal = unitPrice * item.quantity;
    lines.push(
      `${index + 1}. ${item.product.title}`,
      `   اللون: ${item.colorName} | المقاس: ${item.size} | الكمية: ${item.quantity} | سعر القطعة: ${unitPrice} ${CURRENCY_SYMBOL} | الإجمالي: ${lineTotal} ${CURRENCY_SYMBOL}`
    );
  });

  lines.push(
    '',
    'ملخص الفاتورة:',
    `- المجموع الفرعي: ${input.subtotal} ${CURRENCY_SYMBOL}`
  );

  if (input.promoCode && input.discountAmount && input.discountAmount > 0) {
    lines.push(
      `- كود الخصم (${input.promoCode} - ${input.discountPercent ?? 0}%): -${input.discountAmount} ${CURRENCY_SYMBOL}`
    );
  }

  lines.push(
    `- تكلفة التوصيل (${input.regionLabel}): ${
      input.deliveryFee === 0
        ? 'مجاني'
        : `${input.deliveryFee} ${CURRENCY_SYMBOL}`
    }`,
    `- المجموع الكلي النهائي: ${input.totalAmount} ${CURRENCY_SYMBOL}`,
    '- طريقة الدفع: الدفع عند الاستلام (Cash on Delivery)'
  );

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  storePhone: string,
  message: string
): string {
  const targetDigits = normalizeWhatsAppNumber(storePhone);
  return `https://wa.me/${targetDigits}?text=${encodeURIComponent(message)}`;
}
