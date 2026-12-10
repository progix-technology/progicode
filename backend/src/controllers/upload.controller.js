import fs from 'fs/promises';
import path from 'path';
import {
  getCloudinary,
  getCloudinaryFolder,
  isCloudinaryConfigured,
  refreshEnv,
} from '../config/cloudinary.js';
import { uploadDir, hasValidFileSignature } from '../middlewares/upload.middleware.js';
import { compressImageBuffer, formatBytes } from '../utils/imageCompressor.js';

function sanitizeBaseName(originalname = 'image') {
  const ext = path.extname(originalname);
  return (
    path
      .basename(originalname, ext)
      .replace(/[^a-z0-9]/gi, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase()
      .slice(0, 40) || 'asset'
  );
}

function uploadBufferToCloudinary(buffer, options) {
  const cld = getCloudinary();
  return new Promise((resolve, reject) => {
    const stream = cld.uploader.upload_stream(options, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
    stream.end(buffer);
  });
}

export async function handleFileUpload(req, res, next) {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    if (!hasValidFileSignature(req.file)) {
      return res.status(400).json({ success: false, message: 'File content does not match its declared type' });
    }

    const isPdf = req.file.mimetype === 'application/pdf';
    const isResume = req.path.endsWith('/upload-resume');
    const safeBase = sanitizeBaseName(req.file.originalname);
    const uniqueId = `${Date.now()}-${safeBase}`;
    const singleFolder = getCloudinaryFolder();

    // Compress every uploaded image through dedicated sharp WebP compressor
    let finalBuffer = req.file.buffer;
    let compression = null;

    if (!isPdf) {
      const compressed = await compressImageBuffer(req.file.buffer, {
        maxWidth: 1600,
        maxHeight: 1600,
        quality: 78,
      });
      finalBuffer = compressed.buffer;
      compression = {
        originalSize: compressed.originalSize,
        compressedSize: compressed.compressedSize,
        savedPercent: compressed.savedPercent,
        format: compressed.format,
      };
    }

    refreshEnv();
    const driver = (process.env.STORAGE_DRIVER || 'cloudinary').toLowerCase();

    if (isResume && driver !== 'cloudinary' && process.env.NODE_ENV === 'production') {
      return res.status(503).json({ success: false, message: 'Private resume storage is not configured' });
    }

    if (driver === 'cloudinary') {
      if (!isCloudinaryConfigured()) {
        return res.status(400).json({
          success: false,
          message:
            'Cloudinary keys missing in backend/.env — please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.',
        });
      }

      const cloudinary = getCloudinary();
      const uploaded = await uploadBufferToCloudinary(finalBuffer, {
        folder: singleFolder,
        public_id: uniqueId,
        resource_type: isPdf ? 'raw' : 'image',
        type: isResume ? 'authenticated' : 'upload',
        ...(isPdf ? {} : { format: 'webp' }),
        overwrite: false,
      });

      const secureUrl = isResume
        ? cloudinary.url(uploaded.public_id, { resource_type: isPdf ? 'raw' : 'image', type: 'authenticated', sign_url: true, secure: true })
        : uploaded.secure_url;
      return res.json({
        success: true,
        storage: 'cloudinary',
        folder: singleFolder,
        url: secureUrl,
        publicId: uploaded.public_id,
        compression: compression || {
          originalSize: formatBytes(req.file.size),
          compressedSize: formatBytes(req.file.size),
          savedPercent: 0,
        },
      });
    }

    // Local fallback (also stores the compressed WebP image)
    const filename = isPdf ? `${uniqueId}.pdf` : `${uniqueId}.webp`;
    await fs.writeFile(path.join(uploadDir, filename), finalBuffer);
    const baseUrl = `${req.protocol}://${req.get('host')}`;

    return res.json({
      success: true,
      storage: 'local',
      url: `${baseUrl}/uploads/${filename}`,
      filename,
      compression,
    });
  } catch (err) {
    next(err);
  }
}
