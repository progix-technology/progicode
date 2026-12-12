import test from 'node:test';
import assert from 'node:assert/strict';
import { adminBrowserPolicy, csrfTokenFor } from '../src/middlewares/admin-csrf.js';

test('admin browser writes require an allowed origin and proof for the current session', () => {
  process.env.FRONTEND_URL = 'https://admin.example';
  process.env.JWT_SECRET = 'local-test-key';
  const headers = { origin: process.env.FRONTEND_URL, cookie: 'progix_admin_session=session-a' };
  function allowed(baseUrl = '/api/admin', path = '/upload') {
    const req = { method: 'POST', headers, baseUrl, path, get: key => headers[key.toLowerCase()] };
    const res = { set() {}, status(code) { assert.equal(code, 403); return this; }, json() { return false; } };
    return adminBrowserPolicy(req, res, () => true);
  }
  assert.equal(allowed(), false);
  headers['x-csrf-token'] = csrfTokenFor('session-b');
  assert.equal(allowed(), false);
  headers['x-csrf-token'] = csrfTokenFor('session-a');
  assert.equal(allowed(), true);
  headers.referer = process.env.FRONTEND_URL + '/admin';
  headers.origin = 'https://elsewhere.example';
  assert.equal(allowed(), false);
  delete headers.origin;
  assert.equal(allowed(), true);
  delete headers.referer;
  assert.equal(allowed(), false);
  headers.origin = process.env.FRONTEND_URL;
  assert.equal(allowed('/api/auth', '/login'), false);
  headers['x-admin-login'] = '1';
  assert.equal(allowed('/api/auth', '/login'), true);
});
