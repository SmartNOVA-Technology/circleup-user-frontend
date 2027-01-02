import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthForm } from '../../../components/auth/auth-form';
import { validToken } from '../../../lib/auth/validation';
export const metadata: Metadata = { title: 'Reset password', description: 'Set a new password using a CircleUp recovery link.' };
export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return typeof token === 'string' && validToken(token) ? <AuthForm mode="reset-password" token={token}/> : <section className="auth-card"><div className="auth-card-top"><h1>Reset your password</h1><p>Open the reset link from your email, or request a new recovery email.</p></div><Link href="/forgot-password" className="auth-submit">Request reset email</Link><p className="auth-switch"><Link href="/login">Back to login</Link></p></section>;
}
