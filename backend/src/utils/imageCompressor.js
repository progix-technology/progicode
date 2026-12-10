import sharp from 'sharp';

export function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Dedicated server-side image compressor for all Admin uploads.
 * Auto-rotates, strips heavy EXIF metadata, caps max dimensions,
 * and encodes to optimized WebP before saving to Cloudinary.
 */
export async function compressImageBuffer(
  inputBuffer,
  { maxWidth = 1600, maxHeight = 1600, quality = 78 } = {}
) {
  const originalBytes = inputBuffer.length;

  const compressedBuffer = await sharp(inputBuffer)
    .rotate()
    .resize({
      width: maxWidth,
      height: maxHeight,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({
      quality,
      effort: 5,
      smartSubsample: true,
    })
    .toBuffer();

  const compressedBytes = compressedBuffer.length;
  const savedPercent =
    originalBytes > 0
      ? Math.max(0, Math.round(((originalBytes - compressedBytes) / originalBytes) * 100))
      : 0;

  return {
    buffer: compressedBuffer,
    format: 'webp',
    mimeType: 'image/webp',
    originalBytes,
    compressedBytes,
    originalSize: formatBytes(originalBytes),
    compressedSize: formatBytes(compressedBytes),
    savedPercent,
  };
}
