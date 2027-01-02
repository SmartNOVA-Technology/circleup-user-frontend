import type { Metadata } from 'next';
import { AuthForm } from '../../../components/auth/auth-form';
export const metadata: Metadata = { title: 'Login', description: 'Log in to your CircleUp account.' };
export default function Page() { return <AuthForm mode="login"/>; }
