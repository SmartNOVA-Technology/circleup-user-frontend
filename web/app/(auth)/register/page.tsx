import type { Metadata } from 'next';
import { AuthForm } from '../../../components/auth/auth-form';
export const metadata: Metadata = { title: 'Create account', description: 'Start your CircleUp account.' };
export default function Page() { return <AuthForm mode="register"/>; }
