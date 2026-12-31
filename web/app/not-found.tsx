import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import { PublicHeader } from '../components/public/header';
import { PublicFooter } from '../components/public/footer';
import './(public)/public.css';

export default function NotFound() {
  return <div className="public-site">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <PublicHeader/>
    <div className="public-preview-notice"><div className="public-shell">CircleUp is in development. Explore the website preview; account access is not yet available.</div></div>
    <main id="main-content" className="public-shell public-recovery" tabIndex={-1}>
      <span className="public-recovery-icon"><Compass size={34} aria-hidden="true"/></span>
      <p className="eyebrow">404 · Page not found</p>
      <h1>Let's get you <span>back on track.</span></h1>
      <p>The page you requested may have moved or may not exist. Explore CircleUp or find help in our frequently asked questions.</p>
      <div className="hero-actions"><Link href="/" className="button button-primary">Back to home <ArrowRight size={18} aria-hidden="true"/></Link><Link href="/faq" className="button button-secondary">Browse FAQs</Link></div>
    </main>
    <PublicFooter/>
  </div>;
}
