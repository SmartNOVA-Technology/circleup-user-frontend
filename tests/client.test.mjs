import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeApiOrigin, createCustomerApi } from '../packages/api/src/index.ts';
test('API origin rejects insecure remote URLs and credentials or paths', () => {
  assert.equal(normalizeApiOrigin('https://api.example.com/'), 'https://api.example.com');
  assert.equal(normalizeApiOrigin('http://localhost:3000', true), 'http://localhost:3000');
  for (const raw of ['http://localhost:3000', 'http://api.example.com', 'https://user:pass@api.example.com', 'https://api.example.com/api/v1', 'https://api.example.com?token=abc', 'https://api.example.com/#x']) {
    assert.throws(() => normalizeApiOrigin(raw));
  }
});
test('typed customer client uses the exact liveness route and does not attach credentials', async () => {
  const client = createCustomerApi('https://api.example.com', { fetch: async request => {
    assert.equal(request.url, 'https://api.example.com/api/v1/health');
    assert.equal(request.method, 'GET');
    assert.equal(request.headers.get('authorization'), null);
    assert.equal(request.credentials, 'omit');
    return new Response(JSON.stringify({ status: 'ok' }), { status: 200, headers: { 'content-type': 'application/json' } });
  }});
  const result = await client.GET('/api/v1/health');
  assert.deepEqual(result.data, { status: 'ok' });
});
