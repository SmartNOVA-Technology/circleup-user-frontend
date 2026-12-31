import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, UserRound, UsersRound } from 'lucide-react';
import { FaqBrowser } from './faq-browser';
import './faq.css';

const title = 'Frequently Asked Questions';
const description = 'Find clear answers about CircleUp accounts, personal and shared workspaces, plans, tasks, collaboration, messaging and privacy.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const solutions = [
  { name: 'Personal', href: '/solutions/personal', icon: UserRound, copy: 'Your goals and everyday responsibilities.' },
  { name: 'Group', href: '/solutions/group', icon: UsersRound, copy: 'Shared activities with the people you care about.' },
  { name: 'Business', href: '/solutions/business', icon: BriefcaseBusiness, copy: 'Team projects and everyday operations.' },
] as const;

export default function FaqPage() {
  return <main className="faq-page" id="main-content" tabIndex={-1}>
    <FaqBrowser/>
    <section className="public-shell faq-privacy-resource"><div><h2>Understand your privacy controls.</h2><p>Explore workspace access, conversation consent and account controls in more detail.</p></div><Link className="solution-text-link" href="/privacy-control">Privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></section>
    <section className="faq-explore-band"><div className="public-shell faq-explore"><div><p className="eyebrow">Find the right circle</p><h2>Explore <span>your possibilities.</span></h2></div><div className="faq-explore-grid">{solutions.map(({name,href,icon:Icon,copy})=><Link href={href} key={href} className="faq-explore-card"><span className="faq-topic-icon"><Icon size={23} aria-hidden="true"/></span><h3>{name}</h3><p>{copy}</p><span className="solution-text-link">Explore {name.toLowerCase()} <ArrowRight size={16} aria-hidden="true"/></span></Link>)}</div></div></section>
    <section className="public-shell closing-section faq-closing"><div className="closing-card"><div><h2>See CircleUp<br/>in more detail.</h2><p>Explore the tools that bring your plans and people together.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
