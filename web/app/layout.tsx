import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const description = 'CircleUp brings people, plans and progress together for personal life, groups and business. Coordinate everyday responsibilities, shared activities and team projects.';
export const metadata: Metadata = {
  title: { default: 'CircleUp — Bring people, plans and progress together', template: '%s | CircleUp' },
  description,
  applicationName: 'CircleUp',
  openGraph: { type: 'website', title: 'CircleUp — Bring people, plans and progress together', description, siteName: 'CircleUp' },
  twitter: { card: 'summary_large_image', title: 'CircleUp — Bring people, plans and progress together', description },
  // Remove only when the approved canonical domain, legal pages and launch gates are ready.
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('circleup-theme');if(t==='light'||t==='dark')document.documentElement.dataset.publicTheme=t}catch{}" }}/></head><body>{children}</body></html>;
}
