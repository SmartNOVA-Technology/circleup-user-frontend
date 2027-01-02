'use server';

import { redirect } from 'next/navigation';
import { authApi, clearAccess, readAccess, setAccess } from './server';
import { validate, type AuthMode, type ActionState } from './validation';

const error = (message: string): ActionState => ({ kind: 'error', message });
const success = (message: string): ActionState => ({ kind: 'success', message });
const read = (data: FormData, name: string) => { const value = data.get(name); return typeof value === 'string' ? value : ''; };
const unavailable = () => error('Account services are currently unavailable. Please try again later.');
function failure(status: number, mode: AuthMode): ActionState {
  if (status === 429) return error('Too many requests. Please wait before trying again.');
  if (status === 400 && (mode === 'verify-email' || mode === 'reset-password')) return error('This link is invalid or has expired. Request a new email.');
  if (status === 401 && mode === 'login') return error('Unable to sign in. Check your email and password, and make sure your email is verified.');
  if (status === 400) return error('Please check the information you entered and try again.');
  return unavailable();
}

export async function submitAuth(mode: AuthMode, _previous: ActionState, form: FormData): Promise<ActionState> {
  if (!['login','register','forgot-password','resend-verification','verify-email','reset-password'].includes(mode)) return error('Invalid request.');
  const email = read(form, 'email').trim();
  const password = read(form, 'password');
  const displayName = read(form, 'displayName').trim();
  const token = read(form, 'token').trim();
  const confirmation = read(form, 'confirmation');
  const invalid = validate(mode, email, password, displayName, token, confirmation);
  if (invalid) return error(invalid);
  const api = authApi();
  if (!api) return unavailable();
  if (mode === 'register' && process.env.CIRCLEUP_REGISTRATION_ENABLED !== 'true') return error('New account registration is not open yet. Please check back later.');
  let signedIn = false;
  try {
    switch (mode) {
      case 'login': {
        const { data, response } = await api.POST('/api/v1/auth/login', { body: { email, password } });
        if (response.status !== 200 || !data) return failure(response.status, mode);
        if (data.tokenType !== 'Bearer' || typeof data.refreshToken !== 'string' || !data.refreshToken) return unavailable();
        await setAccess(data.accessToken, data.expiresIn);
        signedIn = true;
        break;
      }
      case 'register': {
        const { response } = await api.POST('/api/v1/auth/register', { body: { email, password, displayName } });
        if (response.status !== 202) return failure(response.status, mode);
        return success('If your email is eligible, you will receive an email with instructions to continue. Check your inbox or spam folder.');
      }
      case 'forgot-password': {
        const { response } = await api.POST('/api/v1/auth/forgot-password', { body: { email } });
        if (response.status !== 202) return failure(response.status, mode);
        return success('If an eligible account exists, a password reset email will be sent.');
      }
      case 'resend-verification': {
        const { response } = await api.POST('/api/v1/auth/resend-verification', { body: { email } });
        if (response.status !== 202) return failure(response.status, mode);
        return success('If your email is eligible, a new verification email will be sent.');
      }
      case 'verify-email': {
        const { response } = await api.POST('/api/v1/auth/verify-email', { body: { token } });
        if (response.status !== 204) return failure(response.status, mode);
        return success('Your email has been verified. You can now log in.');
      }
      case 'reset-password': {
        const { response } = await api.POST('/api/v1/auth/reset-password', { body: { password, token } });
        if (response.status !== 204) return failure(response.status, mode);
        return success('Your password has been reset. Log in with your new password.');
      }
    }
  } catch { return unavailable(); }
  if (signedIn) redirect('/account');
  return unavailable();
}

export async function logout(): Promise<void> {
  const access = await readAccess();
  const api = authApi();
  if (access && !api) redirect('/account?logoutError=1');
  if (access && api) {
    try {
      const { response } = await api.POST('/api/v1/auth/logout', { body: {}, headers: { Authorization: `Bearer ${access}` } });
      if (response.status !== 204 && response.status !== 401) redirect('/account?logoutError=1');
    } catch { redirect('/account?logoutError=1'); }
  }
  await clearAccess();
  redirect('/login');
}
