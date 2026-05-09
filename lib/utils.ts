import type { Product } from './types';

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '92335305348';

/**
 * Builds a WhatsApp deep link with full product details so the merchant
 * receives a properly formatted enquiry message.
 */
export function buildWhatsAppLink(product: Product, siteUrl?: string): string {
  const lines: string[] = [];
  lines.push('*Rate Enquiry*');
  lines.push('');
  lines.push(`*Product:* ${product.name}`);

  if (product.category?.name) {
    lines.push(`*Category:* ${product.category.name}`);
  }

  lines.push(
    `*Metal:* ${product.metal_type.charAt(0).toUpperCase() + product.metal_type.slice(1)}`
  );

  if (product.purity) lines.push(`*Purity:* ${product.purity}`);
  if (product.weight_grams)
    lines.push(`*Weight:* ${product.weight_grams} grams`);

  if (product.description) {
    lines.push('');
    lines.push(`*Description:* ${product.description}`);
  }

  if (product.image_url) {
    lines.push('');
    lines.push(`*Image:* ${product.image_url}`);
  }

  if (siteUrl && product.id) {
    lines.push('');
    lines.push(`*View Product:* ${siteUrl}/products/${product.id}`);
  }

  lines.push('');
  lines.push('Please share the current rate. Thank you!');

  const text = encodeURIComponent(lines.join('\n'));
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${text}`;
}

/**
 * Generic WhatsApp link for general enquiries.
 */
export function buildGeneralWhatsAppLink(message?: string): string {
  const defaultMsg =
    "Hello! I'd like to enquire about your gold and silver collection.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${text}`;
}

/**
 * Slugify text for URLs.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Format currency.
 */
export function formatCurrency(
  amount: number | null | undefined,
  currency = 'PKR'
): string {
  if (amount === null || amount === undefined) return '—';
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Combine class names conditionally (mini cn helper).
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
