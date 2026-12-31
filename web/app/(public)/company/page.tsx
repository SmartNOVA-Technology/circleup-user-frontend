import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, CircleCheckBig, ClipboardList, HeartHandshake, Layers3, LockKeyhole, MessagesSquare, ShieldCheck, Target, UserRound, UsersRound } from 'lucide-react';
import { Wordmark } from '../../../components/public/brand';
import './company.css';

const title = 'About CircleUp — Built for the way people come together';
const description = 'Meet CircleUp, a coordination platform by SmartNOVA Vertex Technologies Limited. Learn our purpose, product direction and principles for personal, group and business coordination.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const circles = [
  { name: 'Personal', title: 'Make room for life.', copy: 'Organize individual goals, everyday commitments and personal projects in your own workspace.', icon: UserRound, tone: 'personal', image: '/images/personal-planning.webp', alt: 'A person planning their day in a notebook', width: 960, height: 640, href: '/solutions/personal' },
  { name: 'Group', title: 'Make memories together.', copy: 'Bring friends, families and communities together around shared activities and responsibilities.', icon: UsersRound, tone: 'group', image: '/images/group-getaway.webp', alt: 'Friends enjoying an outdoor getaway together', width: 960, height: 640, href: '/solutions/group' },
  { name: 'Business', title: 'Move work forward.', copy: 'Coordinate team projects, daily operations and launches with clear responsibilities.', icon: BriefcaseBusiness, tone: 'business', image: '/images/business-team.webp', alt: 'Colleagues discussing a project at a table', width: 960, height: 640, href: '/solutions/business' },
] as const;

const principles = [
  { icon: HeartHandshake, title: 'People come first', copy: 'Coordination should help people spend less time chasing updates and more time on the relationships and work that matter.' },
  { icon: ClipboardList, title: 'Make responsibility clear', copy: 'Shared plans work better when people know what needs to happen, who is responsible and how they can contribute.' },
  { icon: LockKeyhole, title: 'Respect boundaries', copy: 'Personal and shared spaces, defined permissions and consent should be part of how people coordinate.' },
  { icon: Layers3, title: 'Build for everyday life', copy: 'Use familiar, connected tools across personal goals, shared activities and team projects, without forcing every circle into the same context.' },
] as const;

export default function CompanyPage() {
  return <main className="company-page" id="main-content" tabIndex={-1}>
    <section className="company-hero-band" aria-labelledby="company-title">
      <div className="public-shell company-hero">
        <div className="company-hero-copy">
          <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Company</span></nav>
          <p className="company-label"><UsersRound size={20} aria-hidden="true"/> About CircleUp</p>
          <h1 id="company-title">Built for the way <span>people come together.</span></h1>
          <p className="company-lead">Life is full of plans, people and shared responsibilities. We’re building CircleUp to make coordinating them feel clearer, more connected and more human.</p>
          <div className="hero-actions"><a href="#our-purpose" className="button button-primary">Discover our purpose <ArrowDown size={19} aria-hidden="true"/></a><Link href="/how-it-works" className="button button-secondary">See how it works <ArrowRight size={18} aria-hidden="true"/></Link></div>
        </div>
        <figure className="company-hero-photo"><Image src="/images/company-community.webp" alt="People gathered at a cafe table discussing a shared plan" width={1440} height={960} sizes="(max-width: 820px) 100vw, 48vw" preload/><figcaption><span className="photo-icon"><HeartHandshake size={22} aria-hidden="true"/></span><div><strong>Good things happen when people come together.</strong><small>Clear plans make space for real connection.</small></div></figcaption></figure>
      </div>
    </section>

    <section className="public-shell company-identity" aria-labelledby="company-identity-title">
      <div className="company-identity-brand"><Wordmark/><span>Created by</span></div>
      <div className="company-identity-copy"><h2 id="company-identity-title">SmartNOVA Vertex Technologies Limited</h2><p>The software development company behind CircleUp. Our focus with CircleUp is building a digital platform that helps people organize what matters, independently and together.</p></div>
    </section>

    <section className="company-purpose-band" id="our-purpose">
      <div className="public-shell company-purpose">
        <div className="company-purpose-copy"><p className="eyebrow">Why we’re building CircleUp</p><h2>Great ideas deserve <span>more than scattered messages.</span></h2><p>Think about a family celebration, a weekend trip, a personal goal or a team project. The hard part often isn’t the idea itself, but keeping responsibilities, conversations and progress connected.</p><p>CircleUp is our approach to that everyday challenge: a dedicated place for each circle, with plans and tasks that help people move forward together.</p><Link className="solution-text-link" href="/features">Explore the coordination tools <ArrowRight size={17} aria-hidden="true"/></Link></div>
        <div className="company-purpose-panel"><article><span className="company-purpose-icon"><Target size={27} aria-hidden="true"/></span><div><p className="company-purpose-label">Our mission</p><h3>Make coordination simpler, clearer and more human.</h3><p>Help people turn ideas into actionable plans, understand responsibilities and stay connected to the things they care about.</p></div></article><article><span className="company-purpose-icon"><HeartHandshake size={27} aria-hidden="true"/></span><div><p className="company-purpose-label">Our vision</p><h3>A world where working together feels more natural.</h3><p>Build technology that supports everyday coordination across life, communities and work, while keeping distinct circles and boundaries.</p></div></article></div>
      </div>
    </section>

    <section className="public-shell company-circles" aria-labelledby="company-circles-title">
      <div className="company-section-heading"><div><p className="eyebrow">Who CircleUp is for</p><h2 id="company-circles-title">One platform.<br/><span>Many ways to come together.</span></h2></div><p>Not every plan belongs in the same space. CircleUp is designed around three different workspace experiences, with connected coordination tools and the right people in each circle.</p></div>
      <div className="company-circle-grid">{circles.map(({name,title,copy,icon:Icon,tone,image,alt,width,height,href})=><article key={name} className="company-circle" data-tone={tone}><Image src={image} alt={alt} width={width} height={height} sizes="(max-width: 820px) 100vw, 33vw"/><div className="company-circle-body"><p className="company-circle-label"><Icon size={19} aria-hidden="true"/>{name}</p><h3>{title}</h3><p>{copy}</p><Link href={href} className="solution-text-link">Explore {name.toLowerCase()} <ArrowRight size={17} aria-hidden="true"/></Link></div></article>)}</div>
    </section>

    <section className="company-principles-band" id="our-principles">
      <div className="public-shell company-principles">
        <div className="company-principles-intro"><p className="eyebrow">What guides our product</p><h2>Good technology starts <span>with people.</span></h2><p>These are the principles behind the way we’re designing CircleUp, from clear shared responsibilities to meaningful consent and distinct workspaces.</p></div>
        <div className="company-principle-grid">{principles.map(({icon:Icon,title,copy})=><article key={title}><span className="company-principle-icon"><Icon size={25} aria-hidden="true"/></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>

    <section className="public-shell company-trust">
      <div className="privacy-card"><div className="privacy-copy"><span className="privacy-symbol"><ShieldCheck size={35} aria-hidden="true"/></span><h2>Building connection <span>with clear boundaries.</span></h2><p>We believe meaningful collaboration includes knowing who has access, what they can do and how consent shapes private conversations.</p><Link href="/privacy-control" className="solution-text-link">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div><ul className="privacy-list"><li><LockKeyhole size={21} aria-hidden="true"/><div><strong>Separate personal and shared spaces</strong><p>Personal goals remain separate from group and business membership.</p></div></li><li><CircleCheckBig size={21} aria-hidden="true"/><div><strong>Clear responsibilities</strong><p>Task ownership, eligible collaboration and defined workspace roles.</p></div></li><li><MessagesSquare size={21} aria-hidden="true"/><div><strong>Consent-based conversations</strong><p>New private conversations start with a request and accepted consent.</p></div></li></ul></div>
    </section>

    <section className="public-shell company-learn"><div><h2>Get to know CircleUp.</h2><p>Learn how the platform fits into the way you plan, work and connect.</p></div><div className="company-learn-links"><Link href="/how-it-works" className="button button-secondary">How it works <ArrowRight size={18} aria-hidden="true"/></Link><Link href="/faq" className="button button-secondary">Frequently asked questions <ArrowRight size={18} aria-hidden="true"/></Link></div></section>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>One idea.<br/>Many meaningful circles.</h2><p>Discover the tools behind CircleUp, built for life and work together.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
