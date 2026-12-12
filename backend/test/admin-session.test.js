import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { protectAdmin } from '../src/middlewares/auth.middleware.js';
import { Session } from '../src/models/AdminSecurity.js';
import AdminUser from '../src/models/AdminUser.js';
import { loginAdmin } from '../src/controllers/auth.controller.js';

test('session guard verifies audience, issuer, active session and password version', async t => {
  process.env.JWT_SECRET = 'unit-test-only';
  const session = t.mock.method(Session, 'exists', async () => true);
  t.mock.method(AdminUser, 'findById', () => ({ select: async () => ({ isActive: true, tokenVersion: 3 }) }));
  async function access(issuer, audience, version = 3) {
    const token = jwt.sign({ sid: 'session', id: 'admin', tokenVersion: version }, process.env.JWT_SECRET, { issuer, audience });
    const req = { headers: { authorization: 'Bearer ' + token } };
    const res = { status(n) { this.code = n; return this; }, json() {} };
    await protectAdmin(req, res, () => { res.code = 200; });
    return res.code;
  }
  assert.equal(await access('progicode-api', 'progicode-admin'), 200);
  assert.equal(await access('other', 'progicode-admin'), 401);
  assert.equal(await access('progicode-api', 'other'), 401);
  assert.equal(await access('progicode-api', 'progicode-admin', 2), 401);
  session.mock.mockImplementation(async () => null);
  assert.equal(await access('progicode-api', 'progicode-admin'), 401);
});

test('expired or consumed OTP challenge cannot create a session', async t => {
  t.mock.method(AdminUser, 'findOneAndUpdate', () => ({ select: async () => null }));
  t.mock.method(AdminUser, 'findOne', async () => null);
  const res = { status(n) { this.code = n; return this; }, json() {} };
  await loginAdmin({ body: { challenge: 'used', code: '123456' } }, res, err => { throw err; });
  assert.equal(res.code, 401);
});
