import type { Metadata } from 'next';
import { AuthForm } from '../../../components/auth/auth-form';
export const metadata: Metadata = { title: 'Verify email', description: 'Verify your CircleUp email address or request a verification email.' };
export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  return typeof token === 'string' ? <AuthForm mode="verify-email" token={token}/> : <AuthForm mode="resend-verification"/>;
}
