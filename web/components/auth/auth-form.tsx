'use client';

import { useActionState, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Eye, EyeOff, LoaderCircle, Mail, AlertCircle } from 'lucide-react';
import { submitAuth } from '../../lib/auth/actions';
import type { AuthMode, ActionState } from '../../lib/auth/validation';

const info = {
  login: { title: 'Welcome back.', intro: 'Log in to keep your plans, people and progress moving together.', button: 'Login' },
  register: { title: 'Let’s get started.', intro: 'Create your CircleUp account and make space for what matters.', button: 'Create account' },
  'forgot-password': { title: 'Forgot your password?', intro: 'Enter the email address associated with your account.', button: 'Send reset email' },
  'resend-verification': { title: 'Verify your email', intro: 'Request a new email verification link to activate your account.', button: 'Resend verification' },
  'verify-email': { title: 'Verify your email', intro: 'Confirm your email using the link sent to your inbox.', button: 'Verify email' },
  'reset-password': { title: 'Create a new password', intro: 'Choose a new password to regain access to your account.', button: 'Reset password' },
} satisfies Record<AuthMode, {title:string; intro:string; button:string}>;
const initial: ActionState = { kind: 'idle' };

function PasswordField({ name, label, isNew, pending, hint }: { name: string; label: string; isNew: boolean; pending: boolean; hint?: string }) {
  const [visible, setVisible] = useState(false);
  return <div className="auth-field"><label htmlFor={name}>{label}</label><div className="auth-password-wrap">
    <input id={name} name={name} type={visible ? 'text' : 'password'} autoComplete={isNew ? 'new-password' : 'current-password'} required minLength={isNew ? 15 : undefined} maxLength={128} disabled={pending} aria-describedby={hint ? name+'-hint' : undefined} placeholder={isNew ? 'At least 15 characters' : 'Enter your password'}/>
    <button type="button" aria-label={visible ? 'Hide '+label.toLowerCase() : 'Show '+label.toLowerCase()} aria-pressed={visible} onClick={()=>setVisible(v=>!v)} disabled={pending}>{visible ? <EyeOff size={19} aria-hidden="true"/> : <Eye size={19} aria-hidden="true"/>}</button>
  </div>{hint && <p id={name+'-hint'} className="auth-hint">{hint}</p>}</div>;
}

export function AuthForm({ mode, token }: { mode: AuthMode; token?: string }) {
  const [state, action, pending] = useActionState(submitAuth.bind(null, mode), initial);
  const labels = info[mode];
  const newPassword = mode==='register' || mode==='reset-password';
  const password = newPassword || mode==='login';
  const email = mode==='login' || mode==='register' || mode==='forgot-password' || mode==='resend-verification';
  const needsToken = mode==='verify-email' || mode==='reset-password';
  return <section className="auth-card" aria-labelledby="auth-title">
    <div className="auth-card-top"><span className="auth-kicker">{mode==='login' ? 'YOUR CIRCLE AWAITS' : mode==='register' ? 'MAKE PLANS HAPPEN' : 'ACCOUNT SECURITY'}</span><h1 id="auth-title">{labels.title}</h1><p>{labels.intro}</p></div>
    {state.kind==='success' ? <div className="auth-success" role="status"><CheckCircle2 size={28} aria-hidden="true"/><p>{state.message}</p><Link className="auth-submit" href="/login">Back to login <ArrowRight size={18} aria-hidden="true"/></Link>{mode==='register' && <Link className="auth-inline-link" href="/verify-email">Resend verification email</Link>}</div> :
      <form action={action} className="auth-form" aria-busy={pending}>
        {state.kind==='error' && <div className="auth-error" role="alert"><AlertCircle size={20} aria-hidden="true"/><span>{state.message}</span></div>}
        {mode==='register' && <div className="auth-field"><label htmlFor="displayName">Full name or display name</label><input id="displayName" name="displayName" autoComplete="name" maxLength={120} required placeholder="Your name" disabled={pending}/></div>}
        {email && <div className="auth-field"><label htmlFor="email">Email address</label><div className="auth-email-wrap"><Mail size={18} aria-hidden="true"/><input type="email" id="email" name="email" autoComplete="email" maxLength={320} placeholder="you@example.com" required disabled={pending}/></div></div>}
        {needsToken && <input type="hidden" name="token" value={token ?? ''}/>}
        {password && <PasswordField name="password" label={newPassword?'New password':'Password'} isNew={newPassword} pending={pending} hint={newPassword?'Use 15–128 characters and avoid common passwords.':undefined}/>}
        {newPassword && <PasswordField name="confirmation" label="Confirm password" isNew pending={pending}/>}
        {mode==='login' && <Link className="auth-inline-link auth-forgot" href="/forgot-password">Forgot password?</Link>}
        {mode==='register' && <p className="auth-legal">Review the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy-policy">Privacy Policy</Link> before creating your account.</p>}
        <button type="submit" className="auth-submit" disabled={pending}>{pending ? <><LoaderCircle size={19} className="auth-spin" aria-hidden="true"/> Please wait…</> : <>{labels.button}<ArrowRight size={18} aria-hidden="true"/></>}</button>
      </form>}
    {mode==='login' ? <><p className="auth-switch">New to CircleUp? <Link href="/register">Get started</Link></p><p className="auth-secondary-text">Need to verify your email? <Link href="/verify-email">Resend verification</Link></p></> :
      mode==='register' ? <p className="auth-switch">Already have an account? <Link href="/login">Login</Link></p> :
      <p className="auth-switch"><Link href="/login">Back to login</Link></p>}
  </section>;
}
