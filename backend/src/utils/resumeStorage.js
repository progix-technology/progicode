import { promisify } from 'node:util';
import { gzip, createGunzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';

const compress = promisify(gzip);

export async function packPdf(bytes) {
  const packed = await compress(bytes);
  return packed.length < bytes.length
    ? { bytes: packed, encoding: 'gzip' }
    : { bytes, encoding: 'identity' };
}

export function streamResume(source, encoding, destination) {
  return encoding === 'gzip'
    ? pipeline(source, createGunzip(), destination)
    : pipeline(source, destination);
}
