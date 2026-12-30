'use client';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export const publicLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Who it’s for', href: '#workspaces' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
] as const;

export function Wordmark() {
  return <span className="wordmark" aria-label="CircleUp">
    <span className="brand-mark" aria-hidden="true"><i/><i/><i/></span>
    <span>circle<span className="brand-up">up</span>.</span>
  </span>;
}

export function PublicHeader() {
  const [menu, setMenu] = useState(false);
  return <header className="public-header" id="top">
    <div className="nav-shell">
      <a className="home-link" href="#top" aria-label="CircleUp home" onClick={() => setMenu(false)}><Wordmark/></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {publicLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
      <a href="#how-it-works" className="button button-nav desktop-cta">Discover CircleUp <ArrowUpRight size={16} aria-hidden="true"/></a>
      <button type="button" className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}>{menu ? <X size={25} aria-hidden="true"/> : <Menu size={25} aria-hidden="true"/>}</button>
    </div>
    <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!menu}>
      {publicLinks.map(link => <a key={link.href} href={link.href} onClick={() => setMenu(false)}>{link.label}</a>)}
      <a href="#how-it-works" className="button button-primary" onClick={() => setMenu(false)}>Discover CircleUp <ArrowUpRight size={16} aria-hidden="true"/></a>
    </nav>
  </header>;
}
