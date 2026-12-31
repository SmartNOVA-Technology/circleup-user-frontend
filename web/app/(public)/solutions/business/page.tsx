import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarCheck, CircleCheckBig, ClipboardList, HandHelping, MailCheck, MessagesSquare, Rocket, Settings2, ShieldCheck, Store, UserRound, UsersRound } from 'lucide-react';
import { SolutionFaq, SolutionFeatureList, SolutionHero, SolutionUseCases } from '../../../../components/public/solution-sections';
import './business.css';

const title = 'Business Solutions — Bring your team’s work together';
const description = 'Coordinate projects, operations and launches with CircleUp business workspaces, team plans, clear task ownership, collaboration, conversations and progress.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const useCases = [
  { icon: BriefcaseBusiness, title: 'Team projects', copy: 'Turn project goals into clear plans, tasks, responsible people and milestones your team can work toward.' },
  { icon: Settings2, title: 'Day-to-day operations', copy: 'Coordinate operational responsibilities, internal requests and the details that keep work moving.' },
  { icon: Rocket, title: 'Launches & campaigns', copy: 'Bring preparation, content, launch activities and cross-team responsibilities into one shared plan.' },
  { icon: Store, title: 'Small businesses & startups', copy: 'Organize work for growing teams, from new initiatives to everyday commitments, without losing sight of who owns what.' },
] as const;

const features = [
  { icon: ClipboardList, title: 'Turn objectives into actionable plans', copy: 'Create dedicated plans for projects or operations, break them into tasks and add useful due dates.' },
  { icon: UsersRound, title: 'Make ownership clear', copy: 'Assign each task to one primary responsible person. Eligible collaborators can support the work without blurring accountability.' },
  { icon: HandHelping, title: 'Unblock work together', copy: 'Eligible members can claim never-assigned tasks, and primary assignees can request help with helper consent and the applicable review process.' },
  { icon: MessagesSquare, title: 'Keep discussions close to the work', copy: 'Use workspace chat and task comments for relevant updates, decisions and resources, subject to permissions.' },
  { icon: CircleCheckBig, title: 'See progress as work moves forward', copy: 'Review task statuses and plan progress to see what is complete and what still needs attention.' },
] as const;

const example = [
  { title: 'Set up the launch plan', copy: 'Invite your team to a business workspace and create a dedicated plan for the product launch.' },
  { title: 'Break down the work', copy: 'Add tasks for product readiness, launch content, packaging and communications, with useful due dates.' },
  { title: 'Coordinate the people', copy: 'Assign a primary owner for each task, add eligible collaborators and request help when needed.' },
  { title: 'Review progress together', copy: 'Keep discussions connected to the work, update task statuses and check remaining responsibilities before launch.' },
] as const;

const questions = [
  { title: 'What is a business workspace?', copy: 'A business workspace is a shared space for a team to coordinate projects, operational responsibilities and communication. It has its own members, roles, plans, tasks and conversations.' },
  { title: 'How do I add people to my team?', copy: 'A workspace owner or admin can invite a colleague by email. A verified active customer with the matching email can accept a valid invitation and join as a member.' },
  { title: 'Who can assign tasks or change responsibilities?', copy: 'A task creator, owner or admin can make an eligible initial assignment; reassignment is restricted to workspace owners and admins. A primary assignee remains responsible, with eligible collaborators able to support the work.' },
  { title: 'How can my team ask for help?', copy: 'A primary assignee can request assistance from another eligible member. Assistance uses explicit helper consent and applicable review rules. Eligible members may also claim tasks that have never been assigned, with only one successful claimant.' },
  { title: 'Can we follow project progress and discuss updates?', copy: 'Yes. Plan progress and task statuses help members review completed and outstanding work. Workspace chat and task comments provide places for discussions, with actions governed by the relevant permissions.' },
  { title: 'Can I keep personal and business plans separate?', copy: 'Yes. Your personal workspace is separate from business workspace memberships. Each business workspace has its own access boundaries, so joining your team does not grant access to personal plans.' },
] as const;

export default function BusinessSolutionsPage() {
  return <main className="solution-page business-solution" id="main-content" tabIndex={-1}>
    <SolutionHero label="Business" title="Better teamwork." accent="Work that moves forward." description="Bring your people, projects and responsibilities into one shared workspace. Give every task a clear owner, keep conversations connected and move toward your team’s next goal together." photo={{src:'/images/business-launch.webp',alt:'A small business team collaborating on product packaging and launch plans in a sunlit studio',width:1440,height:960}} caption="Clear work. Stronger teams." captionDetail="Coordinate the details, deliver together." icon={BriefcaseBusiness} exploreLabel="Explore business solutions"/>

    <section className="solution-benefits" aria-label="Business workspace benefits"><div className="public-shell solution-benefits-inner">
      <span><UsersRound size={22} aria-hidden="true"/> Dedicated team workspaces</span><span><ClipboardList size={22} aria-hidden="true"/> Clear task ownership</span><span><HandHelping size={22} aria-hidden="true"/> Connected collaboration</span><span><CircleCheckBig size={22} aria-hidden="true"/> Visible plan progress</span>
    </div></section>

    <SolutionUseCases eyebrow="Built for the work you do together" title="Different teams." accent="One clear direction." intro="From a small business managing everyday work to a team preparing its next big launch, give shared responsibilities a place to move forward." items={useCases}/>

    <section className="solution-editorial-band" id="business-tools">
      <div className="public-shell solution-editorial business-editorial">
        <figure className="solution-editorial-photo"><Image src="/images/business-team.webp" alt="Colleagues discussing their work around a table in a bright studio office" width={960} height={640} sizes="(max-width: 820px) 100vw, 46vw"/><figcaption><strong>Make room for better teamwork.</strong><span>Bring the people, decisions and next steps into the same conversation.</span></figcaption></figure>
        <div><p className="eyebrow">The team coordination toolkit</p><h2>Less chasing updates. <span>More moving forward.</span></h2><p className="solution-lead">Give your team a shared plan, clear responsibilities and the tools to support each other along the way.</p><SolutionFeatureList items={features}/></div>
      </div>
    </section>

    <section className="public-shell solution-example" id="business-example">
      <div className="solution-example-intro"><p className="eyebrow">A business plan in practice</p><h2>From the next big idea <span>to launch day.</span></h2><p>Imagine a small team preparing to launch a new product. Here’s how a CircleUp business workspace can help bring all the moving parts together.</p><Link className="solution-text-link" href="/how-it-works">See the complete CircleUp journey <ArrowRight size={18} aria-hidden="true"/></Link></div>
      <div className="solution-example-panel"><div className="solution-example-head"><span><CalendarCheck size={25} aria-hidden="true"/></span><div><p>Illustrative example</p><h3>Product launch</h3></div></div><ol className="solution-example-steps">{example.map(({title,copy},i)=><li key={title}><span aria-hidden="true">{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div>
    </section>

    <section className="solution-boundaries">
      <div className="public-shell solution-boundaries-inner"><div><span className="solution-boundaries-icon"><ShieldCheck size={34} aria-hidden="true"/></span><h2>Team access. <span>Clear accountability.</span></h2><p>Business workspaces keep membership and responsibilities scoped to the right team, with defined roles for the people coordinating the work.</p><Link className="control-related-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="solution-boundaries-list"><div><MailCheck size={24} aria-hidden="true"/><div><h3>Invitations and membership</h3><p>Owners and admins invite team members. Accepted invitations establish membership in the business workspace.</p></div></div><div><UsersRound size={24} aria-hidden="true"/><div><h3>Owner, admin and member roles</h3><p>Workspace roles determine permitted management actions. A workspace owner can manage eligible member roles and initiate a consent-based ownership transfer.</p></div></div><div><HandHelping size={24} aria-hidden="true"/><div><h3>Responsibilities and collaboration</h3><p>Task creators, owners and admins manage eligible assignments, with reassignment reserved for owners and admins. Assistance requires helper consent.</p></div></div></div></div>
    </section>

    <section className="public-shell solution-related"><div><p className="eyebrow">One account, different circles</p><h2>Work has its place. <span>So does life.</span></h2><p>Keep your individual goals separate, and use group workspaces for the people and plans outside your team.</p></div><div className="solution-related-grid"><Link href="/solutions/personal" className="solution-related-card" data-tone="personal"><span className="solution-related-icon"><UserRound size={24} aria-hidden="true"/></span><div><h3>Personal</h3><p>Everyday responsibilities and individual goals.</p></div><ArrowRight size={19} aria-hidden="true"/></Link><Link href="/solutions/group" className="solution-related-card" data-tone="group"><span className="solution-related-icon"><UsersRound size={24} aria-hidden="true"/></span><div><h3>Group</h3><p>Trips, family plans and get-togethers.</p></div><ArrowRight size={19} aria-hidden="true"/></Link></div></section>

    <SolutionFaq eyebrow="Business workspace FAQs" title="Clear answers." accent="Stronger coordination." intro="Answers to common questions about organizing work with your team." questions={questions}/>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>Great work starts<br/>with a shared plan.</h2><p>Discover the tools that help your team coordinate together.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
