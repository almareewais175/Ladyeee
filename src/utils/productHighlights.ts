import { Product, SizeOption } from '../types/store';

export function isProductNewArrival(product: Product): boolean {
  if (typeof product.isNewArrival === 'boolean') {
    return product.isNewArrival;
  }
  return product.editorialTag === 'وصل حديثاً';
}

export function isProductBestSeller(product: Product): boolean {
  if (typeof product.isBestSeller === 'boolean') {
    return product.isBestSeller;
  }
  return (
    product.editorialTag === 'الأكثر مبيعاً' ||
    product.editorialTag === 'الأكثر طلباً'
  );
}

export function getAvailableProductSizes(product: Product): SizeOption[] {
  if (product.inStock === false) {
    return [];
  }
  const outSet = new Set(product.outOfStockSizes ?? []);
  return product.sizes.filter((size) => !outSet.has(size));
}

export function isSizeOutOfStock(product: Product, size: SizeOption): boolean {
  if (product.inStock === false) {
    return true;
  }
  return (product.outOfStockSizes ?? []).includes(size);
}

export function isProductOutOfStock(product: Product): boolean {
  return (
    product.inStock === false || getAvailableProductSizes(product).length === 0
  );
}
