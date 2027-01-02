import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { authApi, readAccess } from '../../../lib/auth/server';
import { logout } from '../../../lib/auth/actions';
export const metadata: Metadata = { title: 'Your account', description: 'View your authenticated CircleUp account.' };
export default async function Page({ searchParams }: { searchParams: Promise<{ logoutError?: string }> }) {
  const access = await readAccess();
  if (!access) redirect('/login');
  const api = authApi();
  let account: { email: string; status: 'ACTIVE'; emailVerifiedAt: string } | undefined;
  let unauthorized = false;
  try {
    const result = await api?.GET('/api/v1/me', { headers: { Authorization: `Bearer ${access}` } });
    unauthorized = result?.response.status === 401 || result?.response.status === 403;
    if (result?.response.status === 200 && result.data?.status === 'ACTIVE' && typeof result.data.email === 'string' && result.data.emailVerifiedAt) account = result.data;
  } catch { /* No account claims displayed without a verified response. */ }
  if (unauthorized) redirect('/login');
  const { logoutError } = await searchParams;
  return <section className="auth-card"><div className="auth-card-top"><h1>Your account</h1><p>{account ? 'You are signed in to your verified CircleUp account.' : 'We could not verify your session. Please try again.'}</p></div>
    {account && <dl className="auth-account-details"><dt>Email address</dt><dd>{account.email}</dd><dt>Account status</dt><dd>Email verified · Active</dd></dl>}
    {logoutError === '1' && <p className="auth-error" role="alert">We could not end your server session. Please try again.</p>}
    <form action={logout} className="auth-account-form"><button className="auth-submit" type="submit">Log out</button></form>
  </section>;
}
