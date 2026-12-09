import { Product, ProductColorVariant } from '../types/store';

export interface GallerySlide {
  id: string;
  type: 'image' | 'illustration';
  imageUrl?: string;
  colorHex: string;
  colorName: string;
}

/**
 * Builds an ordered list of gallery slides for a product given the currently
 * selected color variant. Preserves color-specific instant switching while
 * keeping all uploaded product gallery images browsable.
 */
export function buildProductGallery(
  product: Product,
  selectedColor?: ProductColorVariant | null
): GallerySlide[] {
  const activeColor = selectedColor ?? product.colors[0];
  const colorName = activeColor?.name ?? product.colorName;
  const colorHex = activeColor?.hex ?? product.colorHex;
  const isPrimaryColor =
    !activeColor || !product.colors[0] || activeColor.id === product.colors[0].id;

  const baseImages =
    product.images && product.images.length > 0
      ? product.images
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  const slides: GallerySlide[] = [];
  const seenUrls = new Set<string>();

  if (activeColor?.imageUrl) {
    seenUrls.add(activeColor.imageUrl);
    slides.push({
      id: `color-${activeColor.id}`,
      type: 'image',
      imageUrl: activeColor.imageUrl,
      colorHex,
      colorName,
    });
  } else if (!isPrimaryColor || baseImages.length === 0) {
    // Non-primary color without its own photo shows its color-matched illustration first
    slides.push({
      id: `illustration-${activeColor?.id ?? 'default'}`,
      type: 'illustration',
      colorHex,
      colorName,
    });
  }

  baseImages.forEach((url, index) => {
    if (url && !seenUrls.has(url)) {
      seenUrls.add(url);
      slides.push({
        id: `gallery-${index}`,
        type: 'image',
        imageUrl: url,
        colorHex,
        colorName,
      });
    }
  });

  if (slides.length === 0) {
    slides.push({
      id: 'fallback-illustration',
      type: 'illustration',
      colorHex,
      colorName,
    });
  }

  return slides;
}
