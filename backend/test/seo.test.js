import test from 'node:test';
import assert from 'node:assert/strict';
import { canonical, jsonLd, safeSeo, httpsUrl, robotsPolicy } from '../src/validators/seo.js';

test('SEO URL and robots policies reject untrusted values', () => {
  process.env.PUBLIC_SITE_URL = 'https://example.org';
  assert.ok(canonical.safeParse('https://example.org/courses').success);
  assert.equal(canonical.safeParse('https://elsewhere.example/course').success, false);
  for (const value of ['javascript:void(0)', '//example.org', 'http://example.org', 'https://user@example.org']) {
    assert.equal(httpsUrl.safeParse(value).success, false);
  }
  assert.equal(robotsPolicy.safeParse('anything').success, false);
});

test('structured data validates context, nested types, graph entries and URL properties', () => {
  const node = { '@context': 'https://schema.org', '@type': 'Course', name: 'Web Development' };
  assert.ok(jsonLd.safeParse(JSON.stringify(node)).success);
  for (const data of [{ ...node, image: 'javascript:void(0)' }, { ...node, provider: { '@type': 'Other' } },
    { ...node, '@context': 'https://elsewhere.example' }, { '@context': 'https://schema.org', '@graph': [false] }]) {
    assert.equal(jsonLd.safeParse(JSON.stringify(data)).success, false);
  }
  assert.equal(safeSeo({ schemaJsonLd: 'invalid JSON' }).schemaJsonLd, '');
});
