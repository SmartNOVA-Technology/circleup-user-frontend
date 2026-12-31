import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CircleHelp, Mail, MessageCircle, ShieldCheck, UsersRound } from 'lucide-react';
import './contact.css';

const title = 'Contact us — Let’s talk about CircleUp';
const description = 'Contact SmartNOVA Vertex Technologies Limited about CircleUp, find answers to product questions, and learn how to get help with personal, group and business coordination.';
export const metadata: Metadata = { title, description, openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] }, twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] } };

const email = 'smartnovavertextechnologies@gmail.com';
const mail = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;
const topics = [
  { icon: CircleHelp, title: 'Product & general enquiries', copy: 'Questions about CircleUp, its features or how it fits into your everyday plans.', subject: 'CircleUp — Product enquiry', link: 'Ask a question' },
  { icon: BriefcaseBusiness, title: 'Business & partnerships', copy: 'Explore how CircleUp can support your organization or discuss opportunities to work together.', subject: 'CircleUp — Business or partnership enquiry', link: 'Start a conversation' },
  { icon: MessageCircle, title: 'Feedback & technical help', copy: 'Tell us what could be better or describe an issue you encountered while using CircleUp.', subject: 'CircleUp — Feedback or technical help', link: 'Share feedback' },
] as const;

export default function ContactPage() {
  return <main id="main-content" className="contact-page" tabIndex={-1}>
    <section className="contact-hero-band" aria-labelledby="contact-title">
      <div className="public-shell contact-hero">
        <div className="contact-copy">
          <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact us</span></nav>
          <p className="contact-label"><MessageCircle size={20} aria-hidden="true"/> Get in touch</p>
          <h1 id="contact-title">Good conversations<br/> <span>start here.</span></h1>
          <p className="contact-lead">Whether you're exploring CircleUp, coordinating with your people or looking for the right tools for your team, we'd love to hear from you.</p>
          <div className="contact-hero-links"><Link className="button button-primary" href="#contact-options">Find the right contact <ArrowRight size={19} aria-hidden="true"/></Link><Link className="button button-secondary" href="/faq">Browse FAQs</Link></div>
        </div>
        <aside className="contact-inbox" aria-labelledby="contact-inbox-title">
          <div className="contact-inbox-icon"><Mail size={33} aria-hidden="true"/></div>
          <h2 id="contact-inbox-title">Let's connect.</h2>
          <p>Send your enquiry directly to the company behind CircleUp.</p>
          <div className="contact-address"><span>Support & enquiries</span><a href={mail('CircleUp — Enquiry')}>{email}</a></div>
          <a className="button button-primary contact-email-button" href={mail('CircleUp — Enquiry')}>Open email app <ArrowUpRight size={19} aria-hidden="true"/></a>
          <p className="contact-inbox-note">Opens your email app with a prefilled subject. You can also copy the address into your preferred email service.</p>
          <div className="contact-identity"><UsersRound size={19} aria-hidden="true"/><span>SmartNOVA Vertex Technologies Limited</span></div>
        </aside>
      </div>
    </section>
    <section id="contact-options" className="public-shell contact-options" aria-labelledby="contact-options-title">
      <div className="contact-section-heading"><div><p className="eyebrow">How we can help</p><h2 id="contact-options-title">What would you like<br/> to <span>talk about?</span></h2></div><p>Choose a topic to start an email with a relevant subject, so your message has the right context.</p></div>
      <div className="contact-grid">{topics.map(topic => <article key={topic.title} className="contact-topic"><span className="contact-topic-icon"><topic.icon size={25} aria-hidden="true"/></span><h3>{topic.title}</h3><p>{topic.copy}</p><a className="solution-text-link" href={mail(topic.subject)}>{topic.link}<ArrowUpRight size={17} aria-hidden="true"/></a></article>)}</div>
      <div className="contact-safety"><ShieldCheck size={22} aria-hidden="true"/><p><strong>Keep your information safe.</strong> Never send passwords, verification codes, payment credentials or sensitive personal information by email.</p><Link href="/privacy-control" className="solution-text-link">Privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div>
    </section>
    <section className="contact-help-band" aria-labelledby="contact-help-title">
      <div className="public-shell contact-help">
        <div className="contact-help-photo"><Image src="/images/company-community.webp" alt="Friends talking and planning together at a table" width={1440} height={960} sizes="(max-width: 820px) 100vw, 50vw"/></div>
        <div className="contact-help-copy"><p className="eyebrow">Explore at your own pace</p><h2 id="contact-help-title">Find answers <span>before you reach out.</span></h2><p>Learn about the product, your workspace options and the controls that help you coordinate with confidence.</p>
          <div className="contact-resource-list">
            <Link href="/faq"><span><strong>Frequently asked questions</strong><small>Find answers about CircleUp and workspaces.</small></span><ArrowRight size={20} aria-hidden="true"/></Link>
            <Link href="/how-it-works"><span><strong>How CircleUp works</strong><small>Understand how plans, tasks and circles connect.</small></span><ArrowRight size={20} aria-hidden="true"/></Link>
            <Link href="/company"><span><strong>About CircleUp</strong><small>Meet the company and discover our purpose.</small></span><ArrowRight size={20} aria-hidden="true"/></Link>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
