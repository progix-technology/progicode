export function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Dedicated client-side Admin image pre-compressor.
 * Shrinks heavy PNG/JPG photos in browser Canvas to clean WebP before sending
 * to Backend sharp compressor + Cloudinary single-folder storage.
 */
export async function compressAdminImage(
  file,
  { maxWidth = 1600, maxHeight = 1600, quality = 0.82 } = {}
) {
  if (!(file instanceof File) || !file.type.startsWith('image/')) {
    return { file, originalBytes: file?.size || 0 };
  }

  const originalBytes = file.size;

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = bitmapUrl;
    });

    let { width, height } = img;
    if (width > maxWidth || height > maxHeight) {
      const ratio = Math.min(maxWidth / width, maxHeight / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);

    const blob = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/webp', quality)
    );

    if (!blob || blob.size >= originalBytes) {
      return { file, originalBytes };
    }

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
    const compressedFile = new File([blob], `${baseName}.webp`, {
      type: 'image/webp',
      lastModified: Date.now(),
    });

    return { file: compressedFile, originalBytes };
  } catch {
    return { file, originalBytes };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}
