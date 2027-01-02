import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CircleCheck, UsersRound } from 'lucide-react';
import { Wordmark } from '../../components/public/brand';
import { ThemeToggle } from '../../components/public/theme-toggle';
import '../(public)/public.css';
import './auth.css';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="public-site auth-site">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header className="auth-header"><div className="auth-header-inner">
      <Link href="/" className="brand-link" aria-label="CircleUp home"><Wordmark/></Link>
      <div className="auth-header-actions"><Link href="/" className="auth-home"><ArrowLeft size={17} aria-hidden="true"/> Back to home</Link><ThemeToggle/></div>
    </div></header>
    <main id="main-content" tabIndex={-1} className="auth-main">
      <div className="auth-form-panel">{children}</div>
      <aside className="auth-visual" aria-label="Bring people together">
        <div className="auth-visual-art">
          <Image src="/images/group-getaway.webp" alt="Friends spending time together and planning an activity" width={960} height={640} sizes="(min-width: 901px) 50vw, 100vw" priority/>
          <div className="auth-visual-shade"/>
          <div className="auth-visual-content"><div className="auth-visual-icon"><UsersRound size={22} aria-hidden="true"/></div>
            <h2>Life is better<br/>when we plan<br/>together.</h2><p>From the next weekend trip to the next big project, bring the right people and plans into one place.</p>
            <div className="auth-visual-chips"><span><CircleCheck size={17} aria-hidden="true"/> Personal</span><span><CircleCheck size={17} aria-hidden="true"/> Groups</span><span><CircleCheck size={17} aria-hidden="true"/> Business</span></div>
          </div>
        </div>
      </aside>
    </main>
    <footer className="auth-footer"><span>© {new Date().getFullYear()} CircleUp</span><nav aria-label="Help and legal"><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Support</Link></nav></footer>
  </div>;
}
