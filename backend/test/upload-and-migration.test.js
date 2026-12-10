import test from 'node:test';
import assert from 'node:assert/strict';
import { hasValidFileSignature } from '../src/middlewares/upload.middleware.js';
import { buildMigrationOperations } from '../src/seed/migration-utils.js';

test('upload validation checks content signatures, not only MIME type', () => {
  const png = { mimetype: 'image/png', buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]) };
  const fakePng = { mimetype: 'image/png', buffer: Buffer.from('not an image') };
  assert.equal(hasValidFileSignature(png), true);
  assert.equal(hasValidFileSignature(fakePng), false);
});

test('migration operations preserve _id and upsert documents', () => {
  const docs = [{ _id: 'one', value: 1 }, { _id: 'two', value: 2 }];
  const ops = buildMigrationOperations(docs);
  assert.deepEqual(ops[0], { replaceOne: { filter: { _id: 'one' }, replacement: docs[0], upsert: true } });
  assert.equal(ops.length, 2);
});
