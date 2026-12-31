import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarCheck, Check, ChevronDown, CircleCheckBig, ClipboardList, LayoutGrid, LockKeyhole, MailCheck, MessageCircle, MessagesSquare, ShieldCheck, UserRound, UsersRound } from 'lucide-react';
import './how-it-works.css';

const title = 'How it works — From ideas to shared progress';
const description = 'Learn how CircleUp connects accounts, workspaces, plans, task ownership, collaboration and progress in five steps, for personal life, groups and businesses.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const journey = [
  {
    id: 'account', label: 'Create your account', icon: MailCheck,
    heading: 'Start with your own space.',
    copy: 'Register with your email, verify it and sign in. Your personal workspace is available after activation, so you can organize your own responsibilities before joining anyone else.',
    points: ['Create and verify your account.', 'Access your private personal workspace.'],
    example: 'Everyone starts independently.',
    exampleCopy: 'The friends going on a weekend trip activate their own accounts. Their personal plans remain separate from the group they will join.',
  },
  {
    id: 'workspace', label: 'Choose your circle', icon: LayoutGrid,
    heading: 'Bring the right people together.',
    copy: 'Use your personal workspace for individual plans, create a group or business workspace, or accept an invitation to a shared space. Membership and roles define who can access and manage the work.',
    points: ['Create a group or business workspace when needed.', 'Invite people or accept an invitation to join.'],
    example: 'A circle for the getaway.',
    exampleCopy: 'One friend creates a group workspace called “Weekend crew” and invites the people going on the trip.',
  },
  {
    id: 'plan', label: 'Make a plan', icon: CalendarCheck,
    heading: 'Turn an idea into actionable work.',
    copy: 'Create a plan inside the right workspace. Break the goal into tasks with clear descriptions, due dates where useful, and a single primary assignee when someone takes responsibility.',
    points: ['Create a plan for a shared or personal goal.', 'Add tasks, deadlines and responsibilities.'],
    example: 'Saturday road trip.',
    exampleCopy: 'The plan includes arranging transport, choosing the meetup location, preparing food and deciding on activities.',
  },
  {
    id: 'collaborate', label: 'Work together', icon: MessagesSquare,
    heading: 'Share the work, not the confusion.',
    copy: 'Authorized members assign work and add collaborators. Eligible members can claim unassigned tasks or request assistance through the appropriate consent and review process. Discuss the details through workspace chat and task comments.',
    points: ['Keep task ownership clear and involve collaborators.', 'Coordinate help and conversations with the people involved.'],
    example: 'Everyone knows their part.',
    exampleCopy: 'One friend takes responsibility for transport, another handles food, and a collaborator helps with the itinerary. They discuss any changes in their group.',
  },
  {
    id: 'progress', label: 'Follow progress', icon: CircleCheckBig,
    heading: 'See what is ready and what is next.',
    copy: 'Update task statuses as work progresses and review the plan’s progress. Notifications help members follow relevant activity. When work is complete, the group can review the outcome together.',
    points: ['Update tasks and review completion.', 'Use progress and notifications to follow outstanding work.'],
    example: 'Ready for the weekend.',
    exampleCopy: 'Before leaving, the friends review which arrangements are complete and which still need attention. No one has to guess what has been done.',
  },
] as const;

const scenarios = [
  { label: 'Personal', icon: UserRound, title: 'A routine that works for you.', copy: 'Plan your week, organize errands and work toward personal goals.', image: '/images/personal-planning.webp', alt: 'A woman organizing her personal plans in a notebook at home', href: '/solutions/personal' },
  { label: 'Group', icon: UsersRound, title: 'A get-together everyone enjoys.', copy: 'Coordinate trips, celebrations, meetups and shared family responsibilities.', image: '/images/trip-planning.webp', alt: 'Friends planning a trip together with a laptop and travel map', href: '/solutions/group' },
  { label: 'Business', icon: BriefcaseBusiness, title: 'A team moving toward one goal.', copy: 'Align responsibilities across projects, operations and launches.', image: '/images/business-team.webp', alt: 'A business team working together at a table', href: '/solutions/business' },
] as const;

const questions = [
  { title: 'Do I have to create a shared workspace first?', copy: 'No. Your personal workspace is provisioned when your account is activated. Create or join a group or business workspace only when you want to coordinate with other people.' },
  { title: 'How do I bring other people into a workspace?', copy: 'Authorized members send invitations to the shared workspace. Invited people can accept valid invitations, and their membership role determines their access.' },
  { title: 'Can someone help without becoming the primary assignee?', copy: 'Yes. Collaborators can contribute while the task retains one primary assignee. Eligible assistance requests and task claims follow their own consent, review and permission rules.' },
  { title: 'How do I know what has been completed?', copy: 'Tasks have statuses and plans expose progress. Review both to see completed work and outstanding responsibilities; notifications are another way to follow relevant activity.' },
  { title: 'Can I use CircleUp for personal life and work at the same time?', copy: 'Yes. Use your personal space independently and join separate group or business workspaces. The plans, members and permissions remain scoped to each workspace.' },
] as const;

export default function HowItWorksPage() {
  return <main className="journey-page" id="main-content" tabIndex={-1}>
    <section className="journey-hero-band" aria-labelledby="journey-title">
      <div className="public-shell journey-hero">
        <div className="journey-hero-copy"><nav className="journey-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">How it works</span></nav>
          <h1 id="journey-title">Good plans start with a conversation. <span>Great plans get done.</span></h1>
          <p>From a weekend away with friends to a goal you’re working toward on your own, CircleUp helps you turn intention into shared progress in five simple steps.</p>
          <div className="hero-actions"><a className="button button-primary" href="#journey">Walk through the steps <ArrowDown size={19} aria-hidden="true"/></a><Link className="button button-secondary" href="/features">Explore features <ArrowRight size={18} aria-hidden="true"/></Link></div>
        </div>
        <figure className="journey-hero-image"><Image src="/images/group-getaway.webp" alt="Friends enjoying a weekend road trip together and unpacking a picnic" width={960} height={640} sizes="(max-width: 820px) 100vw, 48vw" preload/><figcaption><span className="photo-icon"><CalendarCheck size={22} aria-hidden="true"/></span><div><strong>More time for the moments that matter.</strong><small>Plan together. Make it happen together.</small></div></figcaption></figure>
      </div>
    </section>

    <nav className="journey-nav" aria-label="How it works steps"><ol className="public-shell">{journey.map(({id,label,icon:Icon}, index)=><li key={id}><a href={'#'+id}><span className="journey-nav-icon"><Icon size={20} aria-hidden="true"/></span><span><small>Step {index+1}</small><strong>{label}</strong></span></a></li>)}</ol></nav>

    <section className="public-shell journey-walkthrough" id="journey">
      <div className="journey-intro"><div><p className="eyebrow">Your journey with CircleUp</p><h2>From “let’s do this” <span>to actually doing it.</span></h2></div><p>Follow a weekend getaway as an illustrative example of the same five-step process you can use for any personal, group or business plan.</p></div>
      <ol className="journey-timeline">
        {journey.map(({id, label, icon:Icon, heading, copy, points, example, exampleCopy},index)=><li className="journey-step" key={id} id={id}>
          <span className="journey-step-marker" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
          <div className="journey-step-content"><div className="journey-step-label"><Icon size={19} aria-hidden="true"/>{label}</div><h3>{heading}</h3><p>{copy}</p><ul>{points.map(point=><li key={point}><Check size={18} aria-hidden="true"/><span>{point}</span></li>)}</ul></div>
          <aside className="journey-example" aria-label={'Weekend getaway example: '+label}>
            <div className="journey-example-label"><CalendarCheck size={17} aria-hidden="true"/> Weekend getaway example</div>
            <h3>{example}</h3><p>{exampleCopy}</p>
          </aside>
        </li>)}
      </ol>
    </section>

    <section className="journey-outcome">
      <div className="public-shell journey-outcome-inner"><div><p className="eyebrow">One process, many possibilities</p><h2>Whatever brings you together, <span>start with a clear plan.</span></h2><p>Every circle has different people, needs and responsibilities. The way you coordinate them stays consistent.</p></div>
        <div className="journey-outcome-list"><div><span><ClipboardList size={24} aria-hidden="true"/></span><div><h3>A shared understanding</h3><p>Know what needs to happen and why.</p></div></div><div><span><UsersRound size={24} aria-hidden="true"/></span><div><h3>Clear responsibility</h3><p>Know who owns each task and who can help.</p></div></div><div><span><CircleCheckBig size={24} aria-hidden="true"/></span><div><h3>Visible progress</h3><p>Know what is done and what needs attention.</p></div></div></div>
      </div>
    </section>

    <section className="public-shell journey-scenarios">
      <div className="journey-intro"><div><p className="eyebrow">Make it yours</p><h2>Designed for <span>real life.</span></h2></div><p>Choose the workspace that fits the people and goals you want to organize. You can be part of more than one circle.</p></div>
      <div className="journey-scenario-grid">{scenarios.map(({label,icon:Icon,title,copy,image,alt,href})=><article className="journey-scenario" key={label}><Image src={image} alt={alt} width={960} height={640} sizes="(max-width: 820px) 100vw, 33vw"/><div className="journey-scenario-body"><div className="workspace-label"><Icon size={19} aria-hidden="true"/>{label}</div><h3>{title}</h3><p>{copy}</p><Link href={href} className="journey-link">Explore {label.toLowerCase()} <ArrowRight size={17} aria-hidden="true"/></Link></div></article>)}</div>
    </section>

    <section className="public-shell journey-privacy"><div className="privacy-card"><div className="privacy-copy"><span className="privacy-symbol"><ShieldCheck size={35} aria-hidden="true"/></span><h2>Stay connected. <span>Stay in control.</span></h2><p>The people you coordinate with and the information you share belong in the right circles.</p><Link className="solution-text-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div><ul className="privacy-list"><li><LockKeyhole size={21} aria-hidden="true"/><div><strong>Separate personal and shared spaces</strong><p>Your individual responsibilities stay in your own workspace.</p></div></li><li><UsersRound size={21} aria-hidden="true"/><div><strong>Invitations and scoped permissions</strong><p>Membership and roles determine what shared workspace members can do.</p></div></li><li><MessageCircle size={21} aria-hidden="true"/><div><strong>Consent for private conversations</strong><p>New contacts use conversation requests and acceptance.</p></div></li></ul></div></section>

    <section className="public-shell faq-section journey-faq" id="questions"><div className="faq-heading"><p className="eyebrow">Getting started FAQs</p><h2>Know before <span>you begin.</span></h2><p>Answers to common questions about the coordination journey.</p><Link className="solution-text-link" href="/faq">Browse all FAQs <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="faq-list">{questions.map(({title,copy})=><details key={title}><summary>{title}<ChevronDown size={20} aria-hidden="true"/></summary><p>{copy}</p></details>)}</div></section>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>Better plans.<br/>Better moments together.</h2><p>See the tools that help move every circle forward.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
