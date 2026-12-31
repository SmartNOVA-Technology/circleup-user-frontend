import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, CalendarCheck, Check, ChevronDown, CircleCheckBig, ClipboardList, FileText, HandHelping, LayoutGrid, LockKeyhole, MessageCircle, MessagesSquare, ShieldCheck, UserRound, UsersRound } from 'lucide-react';
import './features.css';

const title = 'Product features — Coordinate life and work';
const description = 'Explore CircleUp’s workspaces, plans, tasks, collaboration, assistance, conversations, files, progress and notifications for personal, group and business coordination.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const sections = [
  { id: 'organize', title: 'Organize', icon: LayoutGrid },
  { id: 'collaborate', title: 'Collaborate', icon: UsersRound },
  { id: 'communicate', title: 'Communicate', icon: MessagesSquare },
  { id: 'progress', title: 'Track progress', icon: CircleCheckBig },
  { id: 'control', title: 'Manage access', icon: ShieldCheck },
] as const;

const workspaceTypes = [
  { icon: UserRound, name: 'Personal', copy: 'Your own private space for goals, routines and everyday commitments.', href: '/solutions/personal', tone: 'purple' },
  { icon: UsersRound, name: 'Group', copy: 'Shared plans for friends, families, communities and get-togethers.', href: '/solutions/group', tone: 'green' },
  { icon: BriefcaseBusiness, name: 'Business', copy: 'Coordinate team projects, responsibilities and day-to-day operations.', href: '/solutions/business', tone: 'gold' },
] as const;

const collaboration = [
  { icon: ClipboardList, title: 'One clear assignee', copy: 'Give each task a primary assignee so responsibility is never ambiguous.' },
  { icon: UsersRound, title: 'Collaborators', copy: 'Involve other members in the work without changing who is responsible for delivery.' },
  { icon: HandHelping, title: 'Volunteering & assistance', copy: 'Eligible members can claim available tasks or request help, with consent and the applicable review rules.' },
] as const;

const communication = [
  { icon: MessagesSquare, title: 'Workspace chat', copy: 'Discuss the plan in the context of the shared workspace.' },
  { icon: MessageCircle, title: 'Private conversations', copy: 'Send conversation requests and connect one-to-one when accepted.' },
  { icon: FileText, title: 'Task comments & resources', copy: 'Keep relevant updates and attached resources with the tasks they support.' },
] as const;

const progress = [
  { icon: CircleCheckBig, title: 'Plan progress', copy: 'See how much of a plan is complete and what still needs attention.' },
  { icon: CalendarCheck, title: 'Task status', copy: 'Update the state of each task as work moves forward.' },
  { icon: Bell, title: 'Notifications', copy: 'Stay informed about relevant activity and manage notification preferences.' },
] as const;

const questions = [
  { title: 'Does everyone need to be in the same workspace?', copy: 'No. Each circle is a separate workspace. A person can belong to multiple shared workspaces without combining their plans or membership.' },
  { title: 'Can more than one person work on a task?', copy: 'Yes. A task has a single primary assignee and may include collaborators. Assistance and task claims follow separate consent and eligibility rules.' },
  { title: 'Can I message someone privately?', copy: 'Private conversations use requests and acceptance for new contacts. Workspace discussions remain separate from direct messaging.' },
  { title: 'Can I plan a trip or get-together without a business team?', copy: 'Yes. Group workspaces are specifically designed for shared personal activities and communities, while your own plans can live in your personal workspace.' },
] as const;

function FeatureList({ items }: { items: ReadonlyArray<{ icon: typeof ClipboardList; title: string; copy: string }> }) {
  return <ul className="product-feature-list">{items.map(({icon: Icon, title, copy}) => <li key={title}><span className="problem-icon"><Icon size={21} aria-hidden="true"/></span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ul>;
}

export default function FeaturesPage() {
  return <main className="product-page" id="main-content" tabIndex={-1}>
    <section className="product-hero public-shell" aria-labelledby="product-title">
      <div className="product-hero-copy">
        <nav className="product-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Features</span></nav>
        <h1 id="product-title">More than a checklist.<br/><span>Better together.</span></h1>
        <p>Everything you need to turn a shared idea into a clear plan — from the first conversation to the work that gets it done.</p>
        <div className="hero-actions"><a className="button button-primary" href="#organize">Explore features <ArrowDown size={19} aria-hidden="true"/></a><Link className="button button-secondary" href="/how-it-works">See how it works</Link></div>
      </div>
      <figure className="product-hero-image"><Image src="/images/business-team.webp" alt="A team collaborating around a table in a bright shared office" width={960} height={640} sizes="(max-width: 820px) 100vw, 48vw" preload/><figcaption><span className="photo-icon"><UsersRound size={22} aria-hidden="true"/></span><div><strong>Clarity for everyone involved.</strong><small>Different people. One shared purpose.</small></div></figcaption></figure>
    </section>

    <nav className="product-section-nav" aria-label="Feature categories"><div className="public-shell">{sections.map(({id,title,icon:Icon}) => <a key={id} href={'#'+id}><Icon size={20} aria-hidden="true"/>{title}</a>)}</div></nav>

    <section className="public-shell product-organize" id="organize">
      <div className="product-section-heading"><div><p className="eyebrow">Workspaces, plans & tasks</p><h2>Give every part of life <span>its own space.</span></h2></div><p>Start with a workspace, put your ideas into plans, and break them down into tasks. There’s a place for every responsibility — on your own or together.</p></div>
      <div className="product-workspaces">{workspaceTypes.map(({icon:Icon,name,copy,href,tone})=><article className="product-workspace" key={name} data-tone={tone}><span className="product-workspace-icon"><Icon size={25} aria-hidden="true"/></span><h3>{name}</h3><p>{copy}</p><Link href={href} className="product-text-link">Explore {name.toLowerCase()} <ArrowRight size={16} aria-hidden="true"/></Link></article>)}</div>
      <div className="product-plan-flow" aria-label="How workspaces, plans and tasks relate">
        <div><LayoutGrid size={24} aria-hidden="true"/><span><strong>Workspace</strong><small>Weekend getaway</small></span></div><ArrowRight className="flow-arrow" size={23} aria-hidden="true"/>
        <div><CalendarCheck size={24} aria-hidden="true"/><span><strong>Plan</strong><small>Saturday road trip</small></span></div><ArrowRight className="flow-arrow" size={23} aria-hidden="true"/>
        <div><ClipboardList size={24} aria-hidden="true"/><span><strong>Tasks</strong><small>Transport, food, activities</small></span></div>
      </div>
    </section>

    <section className="product-tinted" id="collaborate">
      <div className="public-shell product-split">
        <figure className="product-editorial"><Image src="/images/group-getaway.webp" alt="Friends on a weekend road trip unpacking a picnic" width={960} height={640} sizes="(max-width: 820px) 100vw, 46vw"/><figcaption><strong>Make the trip happen.</strong><span>Share the work, not the confusion.</span></figcaption></figure>
        <div><p className="eyebrow">Assignments, volunteering & assistance</p><h2>Nobody has to <span>do it all alone.</span></h2><p className="product-lead">Give people clarity about their own responsibilities and room to contribute where help is needed.</p><FeatureList items={collaboration}/></div>
      </div>
    </section>

    <section className="public-shell product-split product-communication" id="communicate">
      <div><p className="eyebrow">Chat, messages & resources</p><h2>Keep the conversation <span>close to the work.</span></h2><p className="product-lead">Less searching across scattered threads. Keep discussions with the people and tasks they belong to.</p><FeatureList items={communication}/></div>
      <figure className="product-editorial"><Image src="/images/trip-planning.webp" alt="Friends planning a trip together around a laptop and a travel map" width={1440} height={960} sizes="(max-width: 820px) 100vw, 46vw"/><figcaption><strong>From the first idea to the final detail.</strong><span>Keep everyone on the same page.</span></figcaption></figure>
    </section>

    <section className="product-progress" id="progress">
      <div className="public-shell"><div className="product-section-heading"><div><p className="eyebrow">Progress & notifications</p><h2>Know where things stand.</h2></div><p>See what has moved forward, understand what still needs attention, and stay connected to the activity that matters.</p></div>
        <div className="product-progress-grid">{progress.map(({icon:Icon,title,copy})=><article key={title}><span className="product-progress-icon"><Icon size={26} aria-hidden="true"/></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>

    <section className="public-shell product-scenario">
      <div className="product-scenario-copy"><p className="eyebrow">Putting it together</p><h2>How a weekend away <span>becomes a plan.</span></h2><p>Here’s one example of how a group could use CircleUp to turn “we should go somewhere” into a memorable weekend.</p></div>
      <ol className="product-scenario-list">
        <li><span className="scenario-icon"><UsersRound size={22} aria-hidden="true"/></span><div><h3>Create a group workspace</h3><p>Bring the friends who are going together into one shared space.</p></div></li>
        <li><span className="scenario-icon"><CalendarCheck size={22} aria-hidden="true"/></span><div><h3>Make the trip plan</h3><p>Break down transport, food and activities into individual tasks.</p></div></li>
        <li><span className="scenario-icon"><HandHelping size={22} aria-hidden="true"/></span><div><h3>Share the responsibilities</h3><p>Assign a person to each task and invite collaborators or assistance when needed.</p></div></li>
        <li><span className="scenario-icon"><Check size={22} aria-hidden="true"/></span><div><h3>Follow through together</h3><p>Discuss changes, update task status and review what is ready before leaving.</p></div></li>
      </ol>
    </section>

    <section className="public-shell product-control" id="control">
      <div className="privacy-card"><div className="privacy-copy"><span className="privacy-symbol"><ShieldCheck size={35} aria-hidden="true"/></span><h2>Connected, with <span>clear boundaries.</span></h2><p>Separate workspaces and defined permissions keep your personal and shared responsibilities in the right places.</p><Link className="solution-text-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div><ul className="privacy-list"><li><LockKeyhole size={21} aria-hidden="true"/><div><strong>Private personal workspace</strong><p>Keep individual plans separate from group and business spaces.</p></div></li><li><UsersRound size={21} aria-hidden="true"/><div><strong>Scoped membership and roles</strong><p>Owner, admin and member permissions govern shared workspace access.</p></div></li><li><MessageCircle size={21} aria-hidden="true"/><div><strong>Conversation consent</strong><p>Requests, acceptance and blocking controls help people manage private contacts.</p></div></li></ul></div>
    </section>

    <section className="public-shell faq-section product-faq"><div className="faq-heading"><p className="eyebrow">Feature FAQs</p><h2>A few more <span>answers.</span></h2><p>How CircleUp fits into the way you plan and work.</p><Link className="solution-text-link" href="/faq">Browse all FAQs <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="faq-list">{questions.map(({title,copy})=><details key={title}><summary>{title}<ChevronDown size={20} aria-hidden="true"/></summary><p>{copy}</p></details>)}</div></section>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>Find the circle that<br/>fits your life.</h2><p>Explore personal, group and business workspaces.</p></div><Link className="button button-white" href="/#workspaces">Explore your circles <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
