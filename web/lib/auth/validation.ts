export type AuthMode = 'login' | 'register' | 'forgot-password' | 'resend-verification' | 'verify-email' | 'reset-password';
export type ActionState = { kind: 'idle' | 'error' | 'success'; message?: string };
const common = new Set(['passwordpassword','123456789012345','1234567890123456','password123456789','qwertyuiopasdfgh','letmeinletmeinletmein']);
export const validEmail = (value: string) => value.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const validPassword = (value: string) => value.length >= 15 && value.length <= 128 && /\S/.test(value) && !common.has(value);
export const validToken = (value: string) => /^[A-Za-z0-9_-]{43}$/.test(value);
export function validate(mode: AuthMode, email: string, password: string, displayName: string, token: string, confirmation: string): string | undefined {
  if (['login','register','forgot-password','resend-verification'].includes(mode) && !validEmail(email)) return 'Enter a valid email address.';
  if (mode === 'register' && (!displayName.trim() || displayName.length > 120)) return 'Enter your display name (1–120 characters).';
  if (mode === 'login' && (!password.length || password.length > 128)) return 'Enter your password.';
  if (mode === 'register' || mode === 'reset-password') {
    if (!validPassword(password)) return 'Choose a password of 15–128 characters that is not a common password.';
    if (password !== confirmation) return 'Your passwords do not match.';
  }
  if ((mode === 'verify-email' || mode === 'reset-password') && !validToken(token)) return 'Your link is incomplete or invalid. Request a new email and try again.';
}
