import test from 'node:test';
import assert from 'node:assert/strict';
import { loginSchema, publicLeadSchema } from '../src/validators/schemas.js';
import { courseSchema, leadUpdateSchema } from '../src/validators/admin.schemas.js';

test('login validation rejects malformed credentials', () => {
  assert.equal(loginSchema.safeParse({ email: 'bad', password: 'x' }).success, false);
  assert.equal(loginSchema.safeParse({ email: 'admin@example.com', password: 'secret123' }).success, true);
});

test('public lead validation requires name and phone', () => {
  assert.equal(publicLeadSchema.safeParse({ email: 'a@example.com' }).success, false);
  assert.equal(publicLeadSchema.safeParse({ fullName: 'A Student', mobile: '8953208952' }).success, true);
});

test('admin schemas strip UI-only fields and reject invalid enums', () => {
  const parsed = courseSchema.safeParse({
    title: 'Course', shortDescription: 'Short', description: 'Long', thumbnail: 'https://example.com/a.webp',
    duration: '3 months', category: 'web-development', skillsText: 'React', _id: 'ui-only',
  });
  assert.equal(parsed.success, true);
  assert.equal('skillsText' in parsed.data, false);
  assert.equal(courseSchema.safeParse({ ...parsed.data, category: 'invalid' }).success, false);
  assert.equal(leadUpdateSchema.safeParse({ status: 'Invalid' }).success, false);
});
