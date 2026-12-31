'use client';

import './globals.css';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <html lang="en"><body><main style={{ maxWidth: 680, margin: '0 auto', padding: '64px 22px', lineHeight: 1.65 }}>
    <p style={{ fontWeight: 700, color: 'light-dark(#5147c9,#baabff)' }}>CircleUp</p>
    <h1 style={{ fontSize: 'clamp(34px,6vw,48px)', lineHeight: 1.2, marginBlock: 20 }}>Something went wrong.</h1>
    <p>We couldn't load this page. Try again or return to the homepage.</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginTop: 24 }}>
      <button type="button" onClick={reset} style={{ background: '#5147c9', color: '#fff', padding: '12px 18px', border: 0, borderRadius: 10, minHeight: 44, cursor: 'pointer' }}>Try again</button>
      <a href="/" style={{ textDecoration: 'underline' }}>Back to home</a>
    </div>
  </main></body></html>;
}
