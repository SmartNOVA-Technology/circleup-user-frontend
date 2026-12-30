import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const doc = read('../contracts/customer-api-v0.13.0.json');
const pin = read('../contracts/source.json');
test('contract remains pinned to the reviewed customer projection', () => {
  assert.deepEqual(doc['x-source'], pin);
  assert.equal(doc.info.version, '0.13.0');
  assert.deepEqual(Object.keys(doc.components.securitySchemes), ['customerBearer']);
  const operations = Object.entries(doc.paths).flatMap(([path, methods]) => Object.entries(methods).map(([method, op]) => ({ path, method, op })));
  assert.equal(operations.length, 130);
  assert.equal(operations.filter(({op}) => op.security.some(s => 'customerBearer' in s)).length, 121);
  assert.equal(operations.filter(({path}) => path === '/health' || path === '/api/v1/health').length, 2);
  assert(operations.every(({path, op}) => !path.startsWith('/api/v1/management') && !op.security.some(s => 'staffBearer' in s)));
  assert(operations.some(({path, method}) => path.endsWith('/ownership-transfers/{transferId}/decline') && method === 'post'));
});
test('all projected schema refs resolve within the local artifact', () => {
  function check(value) {
    if (!value || typeof value !== 'object') return;
    if (value.$ref) {
      assert(value.$ref.startsWith('#/components/schemas/'));
      assert(Object.hasOwn(doc.components.schemas, value.$ref.split('/').at(-1)), value.$ref);
    }
    Object.values(value).forEach(check);
  }
  check(doc);
});
