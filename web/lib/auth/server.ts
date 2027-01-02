import 'server-only';
import { createCustomerApi } from '@circleup/api';
import { cookies } from 'next/headers';

// The API origin is server-only; no client-supplied URLs or redirect destinations.
export function authApi() {
  const origin = process.env.CIRCLEUP_API_ORIGIN;
  if (!origin) return null;
  try {
    return createCustomerApi(origin, {
      allowInsecureLocalHttp: process.env.NODE_ENV === 'development',
      fetch: (request) => fetch(request, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(12000) }),
    });
  } catch { return null; }
}
const secure = process.env.NODE_ENV !== 'development';
export const sessionCookie = secure ? '__Host-circleup-access' : 'circleup-dev-access';
export async function readAccess() { return (await cookies()).get(sessionCookie)?.value; }
export async function setAccess(access: string, expiresIn: number) {
  // Current milestone uses only the short-lived access token. Refresh is deferred
  // until single-flight rotation and replay handling are designed and tested.
  if (!access || access.length > 3500 || !/^[A-Za-z0-9._~-]+$/.test(access) || !Number.isInteger(expiresIn) || expiresIn < 1 || expiresIn > 600) throw new Error('Invalid authentication response.');
  (await cookies()).set(sessionCookie, access, { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: expiresIn });
}
export async function clearAccess() {
  (await cookies()).set(sessionCookie, '', { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 0 });
}
