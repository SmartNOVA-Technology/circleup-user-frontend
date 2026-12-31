'use client';

import Link from 'next/link';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main id="main-content" className="public-shell public-recovery" tabIndex={-1}>
    <span className="public-recovery-icon"><AlertCircle size={34} aria-hidden="true"/></span>
    <p className="eyebrow">Something went wrong</p>
    <h1>This page <span>couldn't load.</span></h1>
    <p>Try again, or return to the homepage. If the problem continues, visit Contact Us for help.</p>
    <div className="hero-actions"><button type="button" className="button button-primary" onClick={reset}>Try again <RefreshCw size={18} aria-hidden="true"/></button><Link href="/" className="button button-secondary">Back to home</Link><Link href="/contact" className="solution-text-link">Contact us</Link></div>
  </main>;
}
