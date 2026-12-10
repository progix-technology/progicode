import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { v2 as cloudinary } from 'cloudinary';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, '../../.env');

export function refreshEnv() {
  dotenv.config({ path: envPath, override: true, quiet: true });
}

export function getCloudinaryFolder() {
  refreshEnv();
  return (process.env.CLOUDINARY_FOLDER || 'progix_uploads').trim().replace(/^\/+|\/+$/g, '');
}

export function isCloudinaryConfigured() {
  refreshEnv();
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  );
}

export function getCloudinary() {
  refreshEnv();
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true,
  });
  return cloudinary;
}

export default cloudinary;
