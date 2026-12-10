const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function cleanObjectInPlace(obj) {
  if (!obj || typeof obj !== 'object') return obj;

  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) {
      if (obj[i] && typeof obj[i] === 'object') {
        cleanObjectInPlace(obj[i]);
      }
    }
    return obj;
  }

  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.') || BLOCKED_KEYS.has(key)) {
      delete obj[key];
      continue;
    }
    const val = obj[key];
    if (val && typeof val === 'object') {
      cleanObjectInPlace(val);
    }
  }
  return obj;
}

/**
 * Express 5-compatible NoSQL Operator Injection & Prototype Pollution sanitizer.
 * Strips keys starting with `$` or containing `.` (e.g. `$ne`, `$gt`, `$where`)
 * from req.body, req.query, and req.params in-place.
 */
export function sanitizeNoSql(req, _res, next) {
  if (req.body && typeof req.body === 'object') cleanObjectInPlace(req.body);
  if (req.params && typeof req.params === 'object') cleanObjectInPlace(req.params);
  if (req.query && typeof req.query === 'object') cleanObjectInPlace(req.query);
  next();
}
