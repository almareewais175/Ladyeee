import React, { useEffect, useState } from 'react';
import { Check, ImagePlus, Plus, Star, Trash2, Upload, X } from 'lucide-react';
import {
  FILTER_SIZES,
  PRESET_COLORS,
  STORE_CATEGORIES,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import {
  IllustrationVariant,
  ProductCategoryId,
  ProductColorVariant,
  SizeOption,
} from '../types/store';
import { readImageFileAsDataUrl } from '../utils/imageUpload';
import {
  isProductBestSeller,
  isProductNewArrival,
} from '../utils/productHighlights';
import { AtelierIllustration } from './AtelierIllustration';

const CATEGORY_OPTIONS = STORE_CATEGORIES.filter(
  (c): c is { id: ProductCategoryId; label: string } => c.id !== 'all'
);

const CATEGORY_TO_VARIANT: Record<ProductCategoryId, IllustrationVariant> = {
  dresses: 'dress',
  blouses: 'blouse',
  pants: 'pants',
  jackets: 'jacket',
};

const CATEGORY_DEFAULT_FABRIC: Record<ProductCategoryId, string> = {
  dresses: 'حرير ناعم',
  blouses: 'كتان طبيعي',
  pants: 'كريب مفصل',
  jackets: 'صوف خفيف',
};

function createEmptyColor(index: number): ProductColorVariant {
  const preset = PRESET_COLORS[index % PRESET_COLORS.length];
  return {
    id: `color-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: preset.name,
    hex: preset.hex,
    colorGroup: preset.group,
    imageUrl: undefined,
  };
}

export function ProductFormModal() {
  const {
    isProductFormOpen,
    editingProduct,
    closeProductForm,
    addProduct,
    updateProduct,
    removeProduct,
    selectedCategory,
    setSelectedCategory,
    collectionHighlight,
    setCollectionHighlight,
    setSearchQuery,
  } = useStore();

  const isEditMode = Boolean(editingProduct);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategoryId>('dresses');
  const [price, setPrice] = useState('');
  const [fabric, setFabric] = useState('');
  const [description, setDescription] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [sizes, setSizes] = useState<SizeOption[]>(['S', 'M', 'L', 'XL']);
  const [inStock, setInStock] = useState(true);
  const [outOfStockSizes, setOutOfStockSizes] = useState<SizeOption[]>([]);
  const [isNewArrival, setIsNewArrival] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [colors, setColors] = useState<ProductColorVariant[]>([
    createEmptyColor(0),
  ]);
  const [error, setError] = useState('');
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!isProductFormOpen) {
      return;
    }

    setError('');
    setConfirmDelete(false);
    setUploadingKey(null);

    if (editingProduct) {
      setTitle(editingProduct.title);
      setCategory(editingProduct.category);
      setPrice(String(editingProduct.price));
      setFabric(editingProduct.fabric);
      setDescription(editingProduct.description);
      const initialGallery =
        editingProduct.images && editingProduct.images.length > 0
          ? editingProduct.images
          : editingProduct.imageUrl
          ? [editingProduct.imageUrl]
          : [];
      setGalleryImages(initialGallery);
      setSizes(
        editingProduct.sizes.length > 0
          ? editingProduct.sizes
          : ['S', 'M', 'L', 'XL']
      );
      setInStock(editingProduct.inStock !== false);
      setOutOfStockSizes(editingProduct.outOfStockSizes ?? []);
      setIsNewArrival(isProductNewArrival(editingProduct));
      setIsBestSeller(isProductBestSeller(editingProduct));
      setColors(
        editingProduct.colors.length > 0
          ? editingProduct.colors.map((c) => ({ ...c }))
          : [
              {
                id: `color-${Date.now()}`,
                name: editingProduct.colorName,
                hex: editingProduct.colorHex,
                colorGroup: editingProduct.colorName,
                imageUrl: editingProduct.imageUrl,
              },
            ]
      );
    } else {
      setTitle('');
      setCategory('dresses');
      setPrice('');
      setFabric('');
      setDescription('');
      setGalleryImages([]);
      setSizes(['S', 'M', 'L', 'XL']);
      setInStock(true);
      setOutOfStockSizes([]);
      setIsNewArrival(false);
      setIsBestSeller(false);
      setColors([createEmptyColor(0)]);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProductForm();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isProductFormOpen, editingProduct, closeProductForm]);

  if (!isProductFormOpen) {
    return null;
  }

  const toggleSize = (size: SizeOption) => {
    setSizes((prev) => {
      if (prev.includes(size)) {
        setOutOfStockSizes((outPrev) => outPrev.filter((s) => s !== size));
        return prev.filter((s) => s !== size);
      }
      return FILTER_SIZES.filter((s) => prev.includes(s) || s === size);
    });
  };

  const toggleSizeOutOfStock = (size: SizeOption) => {
    setOutOfStockSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleGalleryImagesUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    setUploadingKey('main');
    setError('');
    try {
      const files = Array.from(fileList);
      const uploadedUrls = await Promise.all(
        files.map((file) => readImageFileAsDataUrl(file))
      );
      setGalleryImages((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'تعذّر رفع الصور من الجهاز.'
      );
    } finally {
      setUploadingKey(null);
      e.target.value = '';
    }
  };

  const handleSetPrimaryGalleryImage = (index: number) => {
    setGalleryImages((prev) => {
      if (index <= 0 || index >= prev.length) return prev;
      const chosen = prev[index];
      return [chosen, ...prev.filter((_, i) => i !== index)];
    });
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleColorImageUpload = async (
    colorId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(colorId);
    setError('');
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setColors((prev) =>
        prev.map((c) => (c.id === colorId ? { ...c, imageUrl: dataUrl } : c))
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'تعذّر رفع صورة اللون من الجهاز.'
      );
    } finally {
      setUploadingKey(null);
      e.target.value = '';
    }
  };

  const handleAddColorRow = () => {
    setColors((prev) => [...prev, createEmptyColor(prev.length)]);
  };

  const handleRemoveColorRow = (colorId: string) => {
    setColors((prev) =>
      prev.length > 1 ? prev.filter((c) => c.id !== colorId) : prev
    );
  };

  const handleUpdateColorField = (
    colorId: string,
    patch: Partial<ProductColorVariant>
  ) => {
    setColors((prev) =>
      prev.map((c) => (c.id === colorId ? { ...c, ...patch } : c))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const numericPrice = Number(price);

    if (!trimmedTitle) {
      setError('يرجى إدخال اسم المنتج.');
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('يرجى إدخال سعر صحيح بالشيكل أكبر من صفر.');
      return;
    }

    if (sizes.length === 0) {
      setError('يرجى اختيار مقاس واحد على الأقل للمنتج.');
      return;
    }

    const sanitizedColors: ProductColorVariant[] = colors
      .map((c) => {
        const cleanName = c.name.trim();
        return {
          ...c,
          name: cleanName,
          colorGroup: cleanName || c.colorGroup,
        };
      })
      .filter((c) => c.name.length > 0);

    if (sanitizedColors.length === 0) {
      setError('يرجى إدخال اسم لون واحد على الأقل.');
      return;
    }

    const primaryGalleryImage = galleryImages[0];

    // Ensure primary color uses primaryGalleryImage as fallback if it doesn't have its own upload
    const normalizedColors = sanitizedColors.map((c, idx) =>
      idx === 0 && !c.imageUrl && primaryGalleryImage
        ? { ...c, imageUrl: primaryGalleryImage }
        : c
    );

    const primaryColor = normalizedColors[0];
    const finalImages =
      galleryImages.length > 0
        ? galleryImages
        : primaryColor.imageUrl
        ? [primaryColor.imageUrl]
        : [];
    const categoryMeta = CATEGORY_OPTIONS.find((c) => c.id === category);
    const categoryLabel = categoryMeta?.label ?? 'الفساتين';

    const payload = {
      title: trimmedTitle,
      category,
      categoryLabel,
      price: Math.round(numericPrice),
      sizes,
      description:
        description.trim() ||
        'قطعة نسائية أنيقة بتفاصيل هادئة وخامة مريحة تناسب الإطلالات اليومية والمناسبات.',
      fabric: fabric.trim() || CATEGORY_DEFAULT_FABRIC[category],
      colorName: primaryColor.name,
      colorHex: primaryColor.hex,
      colors: normalizedColors,
      imageUrl: finalImages[0] ?? primaryColor.imageUrl,
      images: finalImages,
      illustrationVariant: CATEGORY_TO_VARIANT[category],
      isNewArrival,
      isBestSeller,
      inStock,
      outOfStockSizes: outOfStockSizes.filter((s) => sizes.includes(s)),
      editorialTag: isNewArrival
        ? 'وصل حديثاً'
        : isBestSeller
        ? 'الأكثر مبيعاً'
        : isEditMode
        ? editingProduct?.editorialTag &&
          editingProduct.editorialTag !== 'وصل حديثاً' &&
          editingProduct.editorialTag !== 'الأكثر مبيعاً' &&
          editingProduct.editorialTag !== 'الأكثر طلباً'
          ? editingProduct.editorialTag
          : undefined
        : undefined,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
      setSearchQuery('');
      if (selectedCategory !== 'all' && selectedCategory !== category) {
        setSelectedCategory(category);
      }
      if (
        (collectionHighlight === 'new-arrival' && !isNewArrival) ||
        (collectionHighlight === 'best-seller' && !isBestSeller)
      ) {
        setCollectionHighlight('all');
      }
    }

    closeProductForm();
  };

  const handleDeleteProduct = () => {
    if (!editingProduct) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    removeProduct(editingProduct.id);
    closeProductForm();
  };

  const previewColor = colors[0];
  const previewSrc = galleryImages[0] ?? previewColor?.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#261F1D]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-modal-title"
      onClick={closeProductForm}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5DDD5] bg-[#FAF7F4] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD5] pb-4">
          <div>
            <p className="text-xs font-medium text-[#9E5E5B]">
              لوحة إدارة متجر ليديز ستايل
            </p>
            <h2
              id="product-form-modal-title"
              className="mt-1 font-display text-xl font-bold text-[#261F1D]"
            >
              {isEditMode ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeProductForm}
            aria-label="إغلاق نافذة المنتج"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {error && (
            <p
              role="alert"
              className="rounded-lg border border-[#9E5E5B]/40 bg-[#F6ECEA] px-3.5 py-2.5 text-xs font-medium text-[#874C49]"
            >
              {error}
            </p>
          )}

          {/* Top Grid: Basic Info + Main Image Upload */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-8">
              <div>
                <label
                  htmlFor="product-form-name"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  اسم المنتج <span className="text-[#9E5E5B]">*</span>
                </label>
                <input
                  id="product-form-name"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: فستان لينين صيفي بكسرات ناعمة"
                  autoFocus
                  className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="product-form-category"
                    className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                  >
                    الفئة <span className="text-[#9E5E5B]">*</span>
                  </label>
                  <select
                    id="product-form-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ProductCategoryId)
                    }
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm text-[#261F1D] focus:border-[#9E5E5B] focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="product-form-price"
                    className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                  >
                    السعر (₪ / شيكل) <span className="text-[#9E5E5B]">*</span>
                  </label>
                  <input
                    id="product-form-price"
                    type="number"
                    min="1"
                    step="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="380"
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm tabular-nums text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="product-form-fabric"
                    className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                  >
                    نوع القماش
                  </label>
                  <input
                    id="product-form-fabric"
                    type="text"
                    value={fabric}
                    onChange={(e) => setFabric(e.target.value)}
                    placeholder={CATEGORY_DEFAULT_FABRIC[category]}
                    className="h-10 w-full rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:outline-none"
                  />
                </div>
              </div>

              {/* Overall Stock Status (In Stock / Out of Stock) */}
              <div>
                <span className="mb-2 block text-xs font-medium text-[#261F1D]">
                  حالة توفر القطعة في المخزون
                </span>
                <div className="inline-flex rounded-lg border border-[#E5DDD5] bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setInStock(true)}
                    aria-pressed={inStock}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      inStock
                        ? 'bg-[#1D7A58] text-white'
                        : 'text-[#635652] hover:text-[#261F1D]'
                    }`}
                  >
                    متوفر (In Stock)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInStock(false)}
                    aria-pressed={!inStock}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      !inStock
                        ? 'bg-red-700 text-white'
                        : 'text-[#635652] hover:text-[#261F1D]'
                    }`}
                  >
                    نفدت الكمية (Out of Stock)
                  </button>
                </div>
              </div>

              {/* Sizes Checkboxes (XS to 3XL) + Per-Size Stock Status */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#261F1D]">
                    المقاسات المتوفرة (XS وحتى 3XL){' '}
                    <span className="text-[#9E5E5B]">*</span>
                  </span>
                  <span className="text-[11px] text-[#635652]">
                    يمكنكِ الضغط على «نفد» لتمييز مقاس غير متوفر مؤقتاً
                  </span>
                </div>
                <div className="flex flex-wrap items-start gap-2">
                  {FILTER_SIZES.map((size) => {
                    const checked = sizes.includes(size);
                    const markedOut = outOfStockSizes.includes(size);
                    return (
                      <div
                        key={size}
                        className="flex flex-col items-center gap-1"
                      >
                        <label
                          className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold tabular-nums transition-colors select-none ${
                            checked
                              ? markedOut || !inStock
                                ? 'border-[#E5DDD5] bg-[#F3EDE7] text-[#635652]'
                                : 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                              : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#261F1D]/40'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSize(size)}
                            className="h-3.5 w-3.5 accent-[#9E5E5B]"
                          />
                          <span className={checked && markedOut ? 'line-through' : ''}>
                            {size}
                          </span>
                        </label>

                        {checked && inStock && (
                          <button
                            type="button"
                            onClick={() => toggleSizeOutOfStock(size)}
                            className={`rounded px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                              markedOut
                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                : 'bg-[#F3EDE7] text-[#635652] hover:bg-[#E5DDD5] hover:text-[#261F1D]'
                            }`}
                          >
                            {markedOut ? 'نفد' : 'متاح'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Product Highlight Status Checkboxes */}
              <div>
                <span className="mb-2 block text-xs font-medium text-[#261F1D]">
                  حالة تمييز المنتج في المتجر (اختياري)
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors select-none ${
                      isNewArrival
                        ? 'border-[#9E5E5B] bg-[#F6ECEA] text-[#9E5E5B]'
                        : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#261F1D]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isNewArrival}
                      onChange={(e) => setIsNewArrival(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#9E5E5B]"
                    />
                    <span>وصل حديثاً (New Arrival)</span>
                  </label>

                  <label
                    className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors select-none ${
                      isBestSeller
                        ? 'border-[#261F1D] bg-[#261F1D] text-white'
                        : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#261F1D]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isBestSeller}
                      onChange={(e) => setIsBestSeller(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#9E5E5B]"
                    />
                    <span>الأكثر مبيعاً (Best Seller)</span>
                  </label>
                </div>
              </div>

              <div>
                <label
                  htmlFor="product-form-desc"
                  className="mb-1.5 block text-xs font-medium text-[#261F1D]"
                >
                  وصف مختصر (اختياري)
                </label>
                <textarea
                  id="product-form-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="تفاصيل القصة والخامة والمناسبات الملائمة..."
                  className="w-full rounded-lg border border-[#E5DDD5] bg-white p-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:outline-none"
                />
              </div>
            </div>

            {/* Multi-Image Upload & Live Gallery Preview */}
            <div className="flex flex-col md:col-span-4">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#261F1D]">
                  صور المنتج ({galleryImages.length})
                </span>
                {galleryImages.length > 0 && (
                  <span className="text-[11px] text-[#9E5E5B]">
                    الأولى هي الرئيسية
                  </span>
                )}
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#E5DDD5] bg-[#F3EDE7]">
                {previewSrc ? (
                  <img
                    src={previewSrc}
                    alt={title || 'معاينة الصورة الرئيسية'}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <AtelierIllustration
                    variant={CATEGORY_TO_VARIANT[category]}
                    colorHex={previewColor?.hex ?? '#D9B8B5'}
                    colorName={previewColor?.name ?? 'وردي هادئ'}
                    fabric={fabric.trim() || CATEGORY_DEFAULT_FABRIC[category]}
                  />
                )}
              </div>

              <label className="mt-2.5 inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#9E5E5B] bg-white px-3 text-xs font-semibold text-[#9E5E5B] transition-colors hover:bg-[#F6ECEA]">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {uploadingKey === 'main'
                    ? 'جاري رفع الصور...'
                    : galleryImages.length > 0
                    ? '+ إضافة صورة أخرى'
                    : 'رفع صور من الجهاز (متعددة)'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryImagesUpload}
                  className="sr-only"
                />
              </label>

              {/* Thumbnails Preview Grid */}
              {galleryImages.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {galleryImages.map((imgSrc, idx) => {
                    const isPrimary = idx === 0;
                    return (
                      <div
                        key={`${idx}-${imgSrc.slice(0, 24)}`}
                        className={`group relative aspect-[3/4] overflow-hidden rounded-lg border bg-[#F3EDE7] ${
                          isPrimary
                            ? 'border-[#9E5E5B] ring-1 ring-[#9E5E5B]'
                            : 'border-[#E5DDD5]'
                        }`}
                      >
                        <img
                          src={imgSrc}
                          alt={`صورة ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />

                        {/* Primary Indicator / Set Primary Button */}
                        <button
                          type="button"
                          onClick={() => handleSetPrimaryGalleryImage(idx)}
                          title={
                            isPrimary ? 'الصورة الرئيسية' : 'تعيين كصورة رئيسية'
                          }
                          aria-label={
                            isPrimary ? 'الصورة الرئيسية' : 'تعيين كصورة رئيسية'
                          }
                          className={`absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                            isPrimary
                              ? 'border-[#9E5E5B] bg-[#9E5E5B] text-white'
                              : 'border-[#E5DDD5] bg-white/90 text-[#635652] hover:border-[#9E5E5B] hover:text-[#9E5E5B]'
                          }`}
                        >
                          <Star
                            className={`h-3 w-3 ${isPrimary ? 'fill-white' : ''}`}
                            aria-hidden="true"
                          />
                        </button>

                        {/* Remove Thumbnail Button */}
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryImage(idx)}
                          aria-label={`حذف صورة ${idx + 1}`}
                          title="حذف الصورة"
                          className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E5DDD5] bg-white/90 text-[#635652] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Colors & Per-Color Images Section */}
          <div className="rounded-xl border border-[#E5DDD5] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD5] pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#261F1D]">
                  الألوان المتوفرة وصورها
                </h3>
                <p className="mt-0.5 text-xs text-[#635652]">
                  أضيفي ألوان القطعة واربطي كل لون بصورته الخاصة من الجهاز لتتبدل
                  فوراً عند ضغط الزبونة على اللون.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddColorRow}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#F6ECEA] px-3.5 text-xs font-semibold text-[#9E5E5B] transition-colors hover:bg-[#9E5E5B] hover:text-white"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+ إضافة لون</span>
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {colors.map((colorItem, index) => (
                <div
                  key={colorItem.id}
                  className="flex flex-col gap-3 rounded-xl border border-[#E5DDD5] bg-[#FAF7F4] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  {/* Color Picker + Arabic Name + Presets */}
                  <div className="flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <label
                        className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[#E5DDD5] bg-white px-2.5 text-xs text-[#635652]"
                        title="اختاري درجة اللون"
                      >
                        <input
                          type="color"
                          value={colorItem.hex}
                          onChange={(e) =>
                            handleUpdateColorField(colorItem.id, {
                              hex: e.target.value,
                            })
                          }
                          aria-label={`درجة اللون ${index + 1}`}
                          className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                        />
                        <span>اللون {index + 1}</span>
                      </label>

                      <input
                        type="text"
                        value={colorItem.name}
                        onChange={(e) =>
                          handleUpdateColorField(colorItem.id, {
                            name: e.target.value,
                            colorGroup: e.target.value,
                          })
                        }
                        placeholder="اسم اللون بالعربي (مثل: أخضر، أزرق، أسود، أصفر)"
                        aria-label={`اسم اللون ${index + 1}`}
                        className="h-9 min-w-[180px] flex-1 rounded-lg border border-[#E5DDD5] bg-white px-3 text-sm text-[#261F1D] placeholder:text-[#635652]/65 focus:border-[#9E5E5B] focus:outline-none"
                      />
                    </div>

                    {/* Quick Arabic color presets */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-[#635652]">اختيار سريع:</span>
                      {PRESET_COLORS.map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() =>
                            handleUpdateColorField(colorItem.id, {
                              name: preset.name,
                              hex: preset.hex,
                              colorGroup: preset.group,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded border border-[#E5DDD5] bg-white px-1.5 py-0.5 text-[11px] text-[#635652] transition-colors hover:border-[#9E5E5B] hover:text-[#261F1D]"
                        >
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-full border border-[#261F1D]/20"
                            style={{ backgroundColor: preset.hex }}
                          />
                          <span>{preset.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Per-Color Image Upload + Preview + Remove */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="h-14 w-12 overflow-hidden rounded-lg border border-[#E5DDD5] bg-white flex items-center justify-center">
                      {colorItem.imageUrl ? (
                        <img
                          src={colorItem.imageUrl}
                          alt={colorItem.name || 'صورة اللون'}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="h-6 w-6 rounded-full border border-[#261F1D]/20"
                          style={{ backgroundColor: colorItem.hex }}
                        />
                      )}
                    </div>

                    <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5DDD5] bg-white px-3 text-xs font-medium text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]">
                      <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {uploadingKey === colorItem.id
                          ? 'جاري الرفع...'
                          : colorItem.imageUrl
                          ? 'تغيير الصورة'
                          : 'صورة اللون'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleColorImageUpload(colorItem.id, e)}
                        className="sr-only"
                      />
                    </label>

                    {colorItem.imageUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateColorField(colorItem.id, {
                            imageUrl: undefined,
                          })
                        }
                        aria-label={`إزالة صورة اللون ${colorItem.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#635652] hover:text-[#9E5E5B]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}

                    {colors.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveColorRow(colorItem.id)}
                        aria-label={`حذف اللون ${colorItem.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#635652] hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD5] pt-5">
            <div>
              {isEditMode && (
                <button
                  type="button"
                  onClick={handleDeleteProduct}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-xs font-semibold transition-colors ${
                    confirmDelete
                      ? 'border-[#9E5E5B] bg-[#9E5E5B] text-white'
                      : 'border-[#E5DDD5] bg-white text-[#635652] hover:border-[#9E5E5B] hover:text-[#9E5E5B]'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {confirmDelete ? 'تأكيد حذف المنتج نهائياً' : 'حذف المنتج'}
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={closeProductForm}
                className="h-10 rounded-lg border border-[#E5DDD5] bg-white px-5 text-sm font-medium text-[#635652] transition-colors hover:border-[#261F1D]/40 hover:text-[#261F1D]"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#9E5E5B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#874C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1D]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isEditMode ? 'حفظ التعديلات' : 'حفظ وإضافة للمتجر'}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
