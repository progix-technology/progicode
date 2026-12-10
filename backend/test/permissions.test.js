import test from 'node:test';
import assert from 'node:assert/strict';
import { restrictTo } from '../src/middlewares/auth.middleware.js';

test('admin permissions allow configured roles and reject others', () => {
  let nextCalled = false;
  const res = { status: () => res, json: () => res };
  restrictTo('super_admin')({ admin: { role: 'super_admin' } }, res, () => { nextCalled = true; });
  assert.equal(nextCalled, true);

  nextCalled = false;
  let statusCode;
  const deniedRes = { status: (code) => { statusCode = code; return deniedRes; }, json: () => deniedRes };
  restrictTo('super_admin')({ admin: { role: 'editor' } }, deniedRes, () => { nextCalled = true; });
  assert.equal(nextCalled, false);
  assert.equal(statusCode, 403);
});
