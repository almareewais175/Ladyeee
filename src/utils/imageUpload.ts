/**
 * Reads a user-selected image File from the device using FileReader and converts
 * it into a Base64 Data URL for immediate preview and local persistence.
 * Downscales very large photos gently so localStorage stays responsive.
 */
export function readImageFileAsDataUrl(
  file: File,
  maxWidth = 960
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('يرجى اختيار ملف صورة صالح (JPG, PNG, WEBP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      reject(new Error('تعذّر قراءة ملف الصورة من الجهاز.'));
    };

    reader.onload = () => {
      const rawDataUrl = reader.result;
      if (typeof rawDataUrl !== 'string') {
        reject(new Error('تنسيق الصورة غير مدعوم.'));
        return;
      }

      // Skip canvas compression for tiny files or SVGs
      if (file.size <= 350_000 || file.type === 'image/svg+xml') {
        resolve(rawDataUrl);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.round(img.width * scale);
        const targetH = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const compressed = canvas.toDataURL('image/jpeg', 0.84);
        resolve(compressed || rawDataUrl);
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    };

    reader.readAsDataURL(file);
  });
}
