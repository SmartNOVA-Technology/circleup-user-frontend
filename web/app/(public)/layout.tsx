import type { ReactNode } from 'react';
import { PublicHeader } from '../../components/public/header';
import { PublicFooter } from '../../components/public/footer';
import './public.css';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <div className="public-site">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <PublicHeader/>
    <div className="public-preview-notice"><div className="public-shell">CircleUp is in development. Explore the website preview; account access is not yet available.</div></div>
    {children}
    <PublicFooter/>
  </div>;
}
