'use client';

import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Wordmark } from './brand';
import { ThemeToggle } from './theme-toggle';

const groups = [
  { label: 'Product', links: [{ label: 'Features', href: '/features' }, { label: 'How it works', href: '/how-it-works' }] },
  { label: 'Solutions', links: [{ label: 'Personal', href: '/solutions/personal' }, { label: 'Group', href: '/solutions/group' }, { label: 'Business', href: '/solutions/business' }] },
  { label: 'Resources', links: [{ label: 'FAQs', href: '/faq' }, { label: 'Privacy and control', href: '/privacy-control' }, { label: 'Privacy Policy', href: '/privacy-policy' }, { label: 'Terms of Service', href: '/terms' }, { label: 'Acceptable Use Policy', href: '/acceptable-use' }, { label: 'Contact us', href: '/contact' }] },
] as const;
export function PublicHeader() {
  const [active, setActive] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const groupButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const close = () => { setActive(null); setMobile(false); };
  useEffect(() => {
    const dismiss = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) close(); };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (active) { groupButtons.current[active]?.focus(); setActive(null); }
      else if (mobile) { mobileButton.current?.focus(); setMobile(false); }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [active, mobile]);
  return <header className="public-header" ref={header} id="top">
    <div className="public-shell nav-inner">
      <a href="/" className="brand-link" aria-label="CircleUp home" onClick={close}><Wordmark/></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {groups.map(group => <div className="nav-group" key={group.label}>
          <button ref={button => { groupButtons.current[group.label] = button; }} type="button" className="nav-trigger" aria-expanded={active === group.label} aria-controls={`nav-${group.label}`} onClick={() => setActive(value => value === group.label ? null : group.label)}>{group.label}<ChevronDown size={15} aria-hidden="true"/></button>
          <div className="nav-dropdown" id={`nav-${group.label}`} hidden={active !== group.label}>
            {group.links.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}
          </div>
        </div>)}
        <a className="nav-trigger" href="/company" onClick={close}>Company</a>
      </nav>
      {/* Account actions will appear here only once their real routes are implemented. */}
      <div className="nav-end"><ThemeToggle/><div className="nav-actions"><a className="button button-primary button-compact" href="/how-it-works" onClick={close}>How it works <ArrowUpRight size={17} aria-hidden="true"/></a></div>
      <button type="button" ref={mobileButton} className="mobile-toggle" aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-navigation" aria-expanded={mobile} onClick={() => { setActive(null); setMobile(value => !value); }}>{mobile ? <X size={25} aria-hidden="true"/> : <Menu size={25} aria-hidden="true"/>}</button></div>
    </div>
    <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!mobile}>
      {groups.map(group => <div className="mobile-nav-group" key={group.label}><p>{group.label}</p>{group.links.map(link => <a key={link.href} href={link.href} onClick={close}>{link.label}</a>)}</div>)}
      <a href="/company" onClick={close}>Company</a>
    </nav>
  </header>;
}
