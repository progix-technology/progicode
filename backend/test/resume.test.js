import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { Readable, Writable } from 'node:stream';
import { packPdf, streamResume } from '../src/utils/resumeStorage.js';
import { publicLeadSchema } from '../src/validators/schemas.js';
import '../src/config/db.js';
import ResumeUpload from '../src/models/ResumeUpload.js';
import { submitLeadByType } from '../src/controllers/lead.controller.js';

test('compressed and legacy resumes stream their original bytes for preview and download', async () => {
  const original = Buffer.from('%PDF-1.7\n' + 'application text '.repeat(1000));
  const packed = await packPdf(original);
  assert.equal(packed.encoding, 'gzip');
  assert.ok(packed.bytes.length < original.length);
  for (const record of [packed, { bytes: original }]) {
    const chunks = [];
    const destination = new Writable({ write(chunk, _, done) { chunks.push(chunk); done(); } });
    await streamResume(Readable.from([record.bytes]), record.encoding, destination);
    assert.deepEqual(Buffer.concat(chunks), original);
  }
  assert.equal((await packPdf(Buffer.from('%PDF-'))).encoding, 'identity');
});

test('registration casts the resume expiry comparison with filter sanitization enabled', async t => {
  const resumeId = randomUUID();
  const update = t.mock.method(ResumeUpload.collection, 'updateOne', async filter => {
    assert.equal(filter._id, resumeId);
    assert.ok(filter.expiresAt.$gt instanceof Date);
    return { matchedCount: 0 };
  });
  const res = { status(n) { this.code = n; return this; }, json() {} };
  await submitLeadByType('apprenticeship')({ body: { resumeId } }, res, error => { throw error; });
  assert.equal(update.mock.callCount(), 1);
  assert.equal(res.code, 400);
});

test('applications accept an optional upload ID and reject client-provided resume links', () => {
  const form = { name: 'Applicant', phone: '9876543210' };
  for (const patch of [{ resume: 'file.pdf' }, { resumeUrl: 'https://example.org/file' }, { resumeId: 'file.pdf' }]) {
    assert.equal(publicLeadSchema.safeParse({ ...form, ...patch }).success, false);
  }
  assert.equal(publicLeadSchema.safeParse(form).success, true);
  assert.equal(publicLeadSchema.safeParse({ ...form, resumeId: randomUUID() }).success, true);
});
