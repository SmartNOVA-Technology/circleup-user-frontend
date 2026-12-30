import createClient from 'openapi-fetch';
import type { paths } from './schema';
export type { paths, components, operations } from './schema';

/** Public API origin only; credential/session integration is deliberately deferred to CU-UF-002. */
export function normalizeApiOrigin(raw: string, allowInsecureLocalHttp = false): string {
  const url = new URL(raw);
  const local = ['localhost', '127.0.0.1', '[::1]', '10.0.2.2'].includes(url.hostname);
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
      !(url.protocol === 'https:' || (allowInsecureLocalHttp && local && url.protocol === 'http:'))) {
    throw new Error('Expected an HTTPS CircleUp API origin or an explicitly allowed development loopback origin.');
  }
  return url.origin;
}
export function createCustomerApi(origin: string, options: { allowInsecureLocalHttp?: boolean; fetch?: typeof fetch } = {}) {
  return createClient<paths>({ baseUrl: normalizeApiOrigin(origin, options.allowInsecureLocalHttp), credentials: "omit", fetch: options.fetch });
}
