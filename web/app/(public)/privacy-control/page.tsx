import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, ChevronDown, CircleCheckBig, Flag, HandHelping, KeyRound, LockKeyhole, LogOut, MailCheck, MessageCircle, ShieldCheck, UserRound, UsersRound, UserX } from 'lucide-react';
import './privacy-control.css';

const title = 'Privacy and Control — Your space, your boundaries';
const description = 'Understand how CircleUp keeps personal and shared workspaces separate, uses membership and role-based permissions, respects private conversation consent and supports account controls.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const topics = [
  { id: 'workspace-boundaries', label: 'Workspace boundaries', icon: LockKeyhole },
  { id: 'access-permissions', label: 'Access and permissions', icon: UsersRound },
  { id: 'conversation-controls', label: 'Conversation controls', icon: MessageCircle },
  { id: 'account-controls', label: 'Account controls', icon: ShieldCheck },
] as const;

const spaces = [
  { label: 'Personal', icon: UserRound, tone: 'personal', href: '/solutions/personal', title: 'Your own space', copy: 'Your personal plans and tasks are separate from shared workspace membership. Joining a group or business does not give its members access to your individual plans.' },
  { label: 'Group', icon: UsersRound, tone: 'group', href: '/solutions/group', title: 'Your shared circle', copy: 'Friends, families and communities join through accepted invitations. Shared work is available according to membership and the applicable permissions.' },
  { label: 'Business', icon: BriefcaseBusiness, tone: 'business', href: '/solutions/business', title: 'Your team’s workspace', copy: 'Team projects, tasks and conversations stay associated with their business workspace. Owner, admin and member roles define permitted actions.' },
] as const;

const roles = [
  { label: 'Owner', copy: 'Manages workspace roles, invitations and eligible member removal. Only the owner can initiate an ownership transfer; the intended eligible recipient must accept.' },
  { label: 'Admin', copy: 'Manages invitations and eligible member removal, supports workspace management and can reassign tasks. Admins cannot transfer ownership or change member roles.' },
  { label: 'Member', copy: 'Participates in the workspace, creates plans and tasks, and collaborates according to the applicable membership, task and conversation permissions.' },
] as const;

const account = [
  { icon: MailCheck, title: 'Email verification and recovery', copy: 'Account activation requires email verification. If you forget your password, the account recovery flow supports an email-based reset.' },
  { icon: UserRound, title: 'Your profile', copy: 'View and update your own supported profile information. Shared workspace membership is separate from control of your account.' },
  { icon: LogOut, title: 'Sign out of your sessions', copy: 'Choose to end your current session or sign out of all sessions for your authenticated account.' },
  { icon: Bell, title: 'Your notification preferences', copy: 'Manage supported notification preferences and read states. Mandatory notification categories remain enabled.' },
] as const;

const questions = [
  { question: 'Can shared workspace members access my personal plans?', answer: 'No. Access to a shared workspace does not grant membership of your private personal workspace. Each space has its own access boundaries.' },
  { question: 'Can a workspace owner or admin read my private conversations?', answer: 'A workspace role does not grant access to private conversation content. Ordinary access requires participant eligibility and accepted consent. A separate, case-specific review process may apply to reported content.' },
  { question: 'Can I decline a private conversation request?', answer: 'Yes. An eligible recipient can accept or decline a conversation request. Blocking controls also help manage private contact. A shared workspace membership alone does not allow a new private conversation to start without accepted consent.' },
  { question: 'Can I leave a shared workspace?', answer: 'An eligible non-owner member can leave an active shared workspace. An owner must use the applicable ownership and workspace lifecycle controls rather than simply leaving the workspace.' },
  { question: 'Does removing work or a message permanently erase it?', answer: 'Not necessarily. CircleUp uses lifecycle controls for eligible plans, tasks and workspaces, and removed messages can leave a tombstone. Removal, restoration and permanent erasure are distinct concepts.' },
] as const;

export default function PrivacyControlPage() {
  return <main className="control-page" id="main-content" tabIndex={-1}>
    <section className="control-hero-band" aria-labelledby="control-title">
      <div className="public-shell control-hero">
        <div className="control-hero-copy">
          <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy and control</span></nav>
          <p className="control-label"><ShieldCheck size={20} aria-hidden="true"/> Privacy and control</p>
          <h1 id="control-title">Stay connected.<br/><span>Keep control.</span></h1>
          <p className="control-lead">Make room for the people who matter without losing sight of your boundaries. CircleUp connects your circles through separate workspaces, defined permissions and meaningful consent.</p>
          <div className="hero-actions"><a className="button button-primary" href="#workspace-boundaries">Explore your controls <ArrowDown size={19} aria-hidden="true"/></a><a className="button button-secondary" href="#privacy-questions">Privacy questions <ArrowRight size={18} aria-hidden="true"/></a></div>
        </div>
        <figure className="control-hero-photo"><Image src="/images/privacy-control.webp" alt="A woman using her phone in a calm, private home workspace" width={1440} height={960} sizes="(max-width: 820px) 100vw, 48vw" preload/><figcaption><span className="photo-icon"><LockKeyhole size={22} aria-hidden="true"/></span><div><strong>Connection, with clear boundaries.</strong><small>Keep your personal and shared plans in the right places.</small></div></figcaption></figure>
      </div>
    </section>
    <nav className="control-topics" aria-label="Privacy page sections"><div className="public-shell control-topics-inner">{topics.map(({id,label,icon:Icon})=><a key={id} href={'#'+id}><Icon size={21} aria-hidden="true"/>{label}<ArrowDown className="control-topic-arrow" size={15} aria-hidden="true"/></a>)}</div></nav>

    <section className="public-shell control-spaces" id="workspace-boundaries">
      <div className="control-section-heading"><div><p className="eyebrow">Workspace boundaries</p><h2>Different circles.<br/><span>Distinct spaces.</span></h2></div><p>Keep your own goals apart from shared commitments. CircleUp uses workspace-specific membership and permissions to determine who can participate and what they can access.</p></div>
      <div className="control-space-grid">{spaces.map(({label,title,copy,icon:Icon,tone,href})=><article className="control-space" key={label} data-tone={tone}><span className="control-space-icon"><Icon size={26} aria-hidden="true"/></span><p className="control-space-label">{label} workspace</p><h3>{title}</h3><p>{copy}</p><Link href={href} className="solution-text-link">Explore {label.toLowerCase()} <ArrowRight size={17} aria-hidden="true"/></Link></article>)}</div>
      <p className="control-note"><LockKeyhole size={20} aria-hidden="true"/><span>Membership in one shared workspace does not grant access to another workspace.</span></p>
    </section>

    <section className="control-access-band" id="access-permissions">
      <div className="public-shell control-access">
        <div className="control-access-intro"><p className="eyebrow">Access and permissions</p><h2>The right people.<br/><span>The right access.</span></h2><p>Shared workspaces have defined responsibilities. Members join through valid email-bound invitations, and actions depend on the person's role and eligibility in that workspace.</p><div className="control-access-note"><MailCheck size={25} aria-hidden="true"/><div><h3>Joining is intentional</h3><p>Owners and admins can invite people. A verified active customer with the matching email must accept a valid invitation to join as a member.</p></div></div><div className="control-access-note"><HandHelping size={25} aria-hidden="true"/><div><h3>Responsibility stays clear</h3><p>Tasks have at most one primary assignee, with authorized collaborators and consent-based assistance. Reassignment is a separate permitted action.</p></div></div></div>
        <div className="control-roles"><div className="control-roles-heading"><span className="control-space-icon"><UsersRound size={25} aria-hidden="true"/></span><div><h3>Shared workspace roles</h3><p>What each role can do</p></div></div><dl>{roles.map(({label,copy})=><div key={label}><dt><span className="control-role-icon"><CircleCheckBig size={18} aria-hidden="true"/></span>{label}</dt><dd>{copy}</dd></div>)}</dl><p className="control-roles-foot">Permissions also depend on active membership and the state of the workspace, plan or task.</p></div>
      </div>
    </section>

    <section className="control-consent-band" id="conversation-controls">
      <div className="public-shell control-consent"><div className="control-consent-intro"><span className="control-consent-symbol"><MessageCircle size={35} aria-hidden="true"/></span><p className="eyebrow">Conversation controls</p><h2>Connection starts<br/>with <span>choice.</span></h2><p>Shared conversations and private conversations have different boundaries. Being in the same circle does not automatically give someone private messaging access.</p></div>
      <div className="control-consent-list">
        <article><span><MessageCircle size={24} aria-hidden="true"/></span><div><h3>Request and accept</h3><p>New private conversations start with a request between eligible customers who share an active workspace. The intended recipient chooses whether to accept or decline.</p></div></article>
        <article><span><UserX size={24} aria-hidden="true"/></span><div><h3>Manage private contact</h3><p>Blocking controls help manage private interactions. Ordinary message access depends on participant eligibility and accepted consent, not workspace role.</p></div></article>
        <article><span><Flag size={24} aria-hidden="true"/></span><div><h3>Report a concern</h3><p>Supported reporting controls allow eligible people to flag messages for review. Reported-content review is separate from ordinary private conversation access.</p></div></article>
      </div></div>
    </section>

    <section className="public-shell control-account" id="account-controls">
      <div className="control-section-heading"><div><p className="eyebrow">Account controls</p><h2>Make your account<br/><span>work for you.</span></h2></div><p>Manage the supported information and preferences associated with your account, and use account recovery or session controls when you need them.</p></div>
      <div className="control-account-grid">{account.map(({icon:Icon,title,copy})=><article key={title}><span className="control-space-icon"><Icon size={25} aria-hidden="true"/></span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
    </section>

    <section className="public-shell control-data" aria-labelledby="control-data-heading">
      <div className="control-data-inner"><span className="control-data-icon"><KeyRound size={30} aria-hidden="true"/></span><div><h2 id="control-data-heading">Removing work and retaining history</h2><p>Eligible plans, tasks and shared workspaces support lifecycle actions such as archiving, removal or restoration, subject to permissions. Message removal can leave a tombstone. These actions are not a promise of immediate permanent erasure.</p></div></div>
    </section>

    <section className="public-shell faq-section control-faq" id="privacy-questions"><div className="faq-heading"><p className="eyebrow">Privacy FAQs</p><h2>Clarity about <span>your controls.</span></h2><p>Answers to questions about access, consent and workspace boundaries.</p><Link className="solution-text-link" href="/faq">Browse all FAQs <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="faq-list">{questions.map(({question,answer})=><details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></section>

    <section className="public-shell control-policy-note"><ShieldCheck size={21} aria-hidden="true"/><p>This page explains CircleUp's product controls. It is not the formal Privacy Policy or a statement of legal retention periods. Read the <Link href="/privacy-policy" className="control-policy-link">draft Privacy Policy</Link>; the effective notice and release information will be provided before launch.</p></section>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>Bring people together.<br/>Keep boundaries clear.</h2><p>Explore the tools that make intentional coordination possible.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
