import type { Metadata } from 'next';
import { AuthForm } from '../../../components/auth/auth-form';
export const metadata: Metadata = { title: 'Forgot password', description: 'Request an account recovery email.' };
export default function Page() { return <AuthForm mode="forgot-password"/>; }
