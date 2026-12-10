import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const uploadDir = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const allowedMime = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
  'application/pdf',
];

function fileFilter(_req, file, cb) {
  if (allowedMime.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPG, PNG, WEBP, AVIF images and PDF files are allowed'), false);
  }
}

export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 15 * 1024 * 1024 }, // Accepts up to 15 MB raw images prior to compression
});

export function hasValidFileSignature(file) {
  const b = file?.buffer;
  if (!b || b.length < 4) return false;
  const starts = (...bytes) => bytes.every((value, index) => b[index] === value);
  const isJpeg = starts(0xff, 0xd8, 0xff);
  const isPng = starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a);
  const isPdf = b.subarray(0, 5).toString('ascii') === '%PDF-';
  const isWebp = b.subarray(0, 4).toString('ascii') === 'RIFF' && b.subarray(8, 12).toString('ascii') === 'WEBP';
  const isAvif = b.subarray(4, 12).toString('ascii').includes('ftyp') || b.subarray(8, 12).toString('ascii') === 'ftyp';
  return (file.mimetype === 'image/jpeg' && isJpeg) ||
    (file.mimetype === 'image/png' && isPng) ||
    (file.mimetype === 'application/pdf' && isPdf) ||
    (file.mimetype === 'image/webp' && isWebp) ||
    (file.mimetype === 'image/avif' && isAvif);
}
