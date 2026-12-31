import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronDown, type LucideIcon } from 'lucide-react';

export type SolutionPhoto = { src: string; alt: string; width: number; height: number };
export type SolutionItem = { icon: LucideIcon; title: string; copy: string };
type HeroProps = {
  label: string;
  title: string;
  accent: string;
  description: string;
  photo: SolutionPhoto;
  caption: string;
  captionDetail: string;
  icon: LucideIcon;
  exploreLabel: string;
};

export function SolutionHero({ label, title, accent, description, photo, caption, captionDetail, icon: Icon, exploreLabel }: HeroProps) {
  return <section className="solution-hero-band" aria-labelledby="solution-title">
    <div className="public-shell solution-hero">
      <div className="solution-hero-copy">
        <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#workspaces">Solutions</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
        <div className="solution-label"><Icon size={19} aria-hidden="true"/>{label} workspace</div>
        <h1 id="solution-title">{title} <span>{accent}</span></h1>
        <p>{description}</p>
        <div className="hero-actions"><a className="button button-primary" href="#use-cases">{exploreLabel} <ArrowDown size={19} aria-hidden="true"/></a><Link className="button button-secondary" href="/how-it-works">See how it works <ArrowRight size={18} aria-hidden="true"/></Link></div>
      </div>
      <figure className="solution-hero-photo"><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 820px) 100vw, 48vw" preload/><figcaption><span className="photo-icon"><Icon size={21} aria-hidden="true"/></span><div><strong>{caption}</strong><small>{captionDetail}</small></div></figcaption></figure>
    </div>
  </section>;
}

export function SolutionUseCases({ eyebrow, title, accent, intro, items }: { eyebrow: string; title: string; accent: string; intro: string; items: readonly SolutionItem[] }) {
  return <section className="public-shell solution-use-cases" id="use-cases">
    <div className="solution-section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title} <span>{accent}</span></h2></div><p>{intro}</p></div>
    <div className="solution-case-grid">{items.map(({icon: Icon, title, copy})=><article className="solution-case" key={title}><span className="solution-case-icon"><Icon size={26} aria-hidden="true"/></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
  </section>;
}

export function SolutionFeatureList({ items }: { items: readonly SolutionItem[] }) {
  return <ul className="solution-feature-list">{items.map(({icon: Icon,title,copy})=><li key={title}><span className="solution-feature-icon"><Icon size={22} aria-hidden="true"/></span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ul>;
}

export function SolutionFaq({ eyebrow, title, accent, intro, questions }: { eyebrow: string; title: string; accent: string; intro: string; questions: readonly { title: string; copy: string }[] }) {
  return <section className="public-shell faq-section solution-faq" id="questions"><div className="faq-heading"><p className="eyebrow">{eyebrow}</p><h2>{title} <span>{accent}</span></h2><p>{intro}</p><Link className="solution-text-link" href="/faq">Browse all FAQs <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="faq-list">{questions.map(({title,copy})=><details key={title}><summary>{title}<ChevronDown size={20} aria-hidden="true"/></summary><p>{copy}</p></details>)}</div></section>;
}
