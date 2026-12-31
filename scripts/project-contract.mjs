import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const pin = JSON.parse(readFileSync(new URL('../contracts/source.json', import.meta.url), 'utf8'));
const input = process.argv[2];
assert(input, 'Usage: node scripts/project-contract.mjs /path/to/pinned-backend-contract.json');
const bytes = readFileSync(input);
const sha = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
assert.equal(sha, pin.gitBlobSha, 'Backend blob differs from reviewed pin');
const source = JSON.parse(bytes);
assert.equal(source.info.version, pin.version);
assert.equal(source['x-implemented-operation-count'], pin.businessOperations);
assert.equal(source['x-liveness-operation-count'], pin.livenessOperations);
const paths = {};
const publicCustomer = new Set(['/health', '/api/v1/health', '/api/v1/auth/register', '/api/v1/auth/login', '/api/v1/auth/refresh', '/api/v1/auth/verify-email', '/api/v1/auth/resend-verification', '/api/v1/auth/forgot-password', '/api/v1/auth/reset-password']);
for (const [path, methods] of Object.entries(source.paths)) {
  if (path.startsWith('/api/v1/management/')) continue;
  const kept = {};
  for (const [method, op] of Object.entries(methods)) {
    const customer = op.security?.some(s => Object.hasOwn(s, 'customerBearer'));
    assert(!op.security?.some(s => Object.hasOwn(s, 'staffBearer')));
    assert(customer || (Array.isArray(op.security) && op.security.length === 0 && publicCustomer.has(path)), `Unreviewed operation: ${method} ${path}`);
    kept[method] = op;
  }
  paths[path] = kept;
}
const schemas = {};
const collect = value => {
  if (!value || typeof value !== 'object') return;
  if (typeof value.$ref === 'string') {
    assert(value.$ref.startsWith('#/components/schemas/'), `Unexpected ref: ${value.$ref}`);
    const name = value.$ref.slice('#/components/schemas/'.length);
    if (!Object.hasOwn(schemas, name)) {
      assert(Object.hasOwn(source.components.schemas, name));
      schemas[name] = source.components.schemas[name];
      collect(schemas[name]);
    }
  }
  for (const child of Object.values(value)) collect(child);
};
collect(paths);
const count = Object.values(paths).reduce((n, methods) => n + Object.keys(methods).length, 0);
assert.equal(count, pin.customerBusinessOperations + pin.customerLivenessOperations);
const projection = {
  openapi: source.openapi,
  info: { title: 'CircleUp customer REST API (projected)', version: pin.version, description: 'Customer-only integration artifact; registration does not imply release activation.' },
  paths,
  components: { securitySchemes: { customerBearer: source.components.securitySchemes.customerBearer }, schemas },
  'x-source': pin
};
writeFileSync(new URL('../contracts/customer-api-v0.13.0.json', import.meta.url), JSON.stringify(projection, null, 2) + '\n');
