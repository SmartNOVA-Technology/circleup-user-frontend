import Link from 'next/link';
import { Wordmark } from './brand';

const footerGroups = [
  { title: 'Product', links: [{ label: 'Features', href: '/features' }, { label: 'How it works', href: '/how-it-works' }] },
  { title: 'Solutions', links: [{ label: 'Personal', href: '/solutions/personal' }, { label: 'Group', href: '/solutions/group' }, { label: 'Business', href: '/solutions/business' }] },
  { title: 'Resources', links: [{ label: 'FAQs', href: '/faq' }, { label: 'Privacy and control', href: '/privacy-control' }, { label: 'Privacy Policy', href: '/privacy-policy' }, { label: 'Terms of Service', href: '/terms' }, { label: 'Acceptable Use Policy', href: '/acceptable-use' }, { label: 'Contact us', href: '/contact' }] },
];
export function PublicFooter() {
  return <footer className="public-footer" id="company">
    <div className="public-shell footer-grid">
      <div className="footer-brand">
        <Link className="brand-link" href="/" aria-label="CircleUp home"><Wordmark/></Link>
        <p>Bring people, plans and progress together.</p>
        <span className="footer-company">A product of SmartNOVA Vertex Technologies Limited.</span>
        <Link className="footer-about-link" href="/company">About CircleUp</Link>
      </div>
      {footerGroups.map(group => <nav aria-label={`Footer ${group.title.toLowerCase()}`} key={group.title} className="footer-links"><h2>{group.title}</h2>{group.links.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}</nav>)}
    </div>
    <div className="public-shell footer-bottom"><span>© {new Date().getFullYear()} SmartNOVA Vertex Technologies Limited.</span><span>Made for life and work, together.</span></div>
  </footer>;
}
