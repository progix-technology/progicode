import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'node:crypto';
import ResumeUpload from '../models/ResumeUpload.js';
import { packPdf } from '../utils/resumeStorage.js';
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

export const handleFileUpload = (req, res, next) => saveUpload(req, res, next, false);
export const handleResumeUpload = (req, res, next) => saveUpload(req, res, next, true);

async function saveUpload(req, res, next, isResume) {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    if (!hasValidFileSignature(req.file)) {
      return res.status(400).json({ success: false, message: 'File content does not match its declared type' });
    }

    const isPdf = req.file.mimetype === 'application/pdf';
    const safeBase = sanitizeBaseName(req.file.originalname);
    const uniqueId = isResume ? randomUUID() : `${Date.now()}-${safeBase}`;
    const resumeRecord = { _id: uniqueId, resourceType: isPdf ? 'raw' : 'image', expiresAt: new Date(Date.now() + 86400000) };
    const singleFolder = getCloudinaryFolder();

    // Compress every uploaded image through dedicated sharp WebP compressor
    let finalBuffer = req.file.buffer;
    let compression = null;

    if (isPdf && isResume) {
      const packed = await packPdf(finalBuffer);
      finalBuffer = packed.bytes;
      resumeRecord.encoding = packed.encoding;
    } else if (!isPdf) {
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

      const uploaded = await uploadBufferToCloudinary(finalBuffer, {
        folder: singleFolder,
        public_id: uniqueId,
        resource_type: isPdf ? 'raw' : 'image',
        type: isResume ? 'authenticated' : 'upload',
        ...(isPdf ? {} : { format: 'webp' }),
        overwrite: false,
      });

      if (isResume) {
        await ResumeUpload.create({ ...resumeRecord, publicId: uploaded.public_id });
        return res.status(201).json({ success: true, resumeId: uniqueId });
      }
      return res.json({
        success: true,
        storage: 'cloudinary',
        folder: singleFolder,
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
        compression: compression || {
          originalSize: formatBytes(req.file.size),
          compressedSize: formatBytes(req.file.size),
          savedPercent: 0,
        },
      });
    }

    if (isResume) {
      await ResumeUpload.create({ ...resumeRecord, localBytes: finalBuffer });
      return res.status(201).json({ success: true, resumeId: uniqueId });
    }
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
