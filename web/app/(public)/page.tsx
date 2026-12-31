import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, CalendarCheck, Check, ChevronDown, CircleCheckBig, ClipboardList, HandHelping, LayoutGrid, LockKeyhole, MessageCircle, MessagesSquare, ShieldCheck, UserRound, UsersRound } from 'lucide-react';

const workspaces = [
  { id: 'personal', icon: UserRound, label: 'Personal', title: 'Make room for what matters.', description: 'Keep your goals, routines, errands and everyday responsibilities organized in a space that is yours.', examples: 'Daily life · Personal goals · Life admin', image: '/images/personal-planning.webp', alt: 'A woman writing her personal plans in a notebook at home' },
  { id: 'group', icon: UsersRound, label: 'Group', title: 'Make memories, not confusion.', description: 'Plan a weekend getaway, organize a get-together or bring your family and community together around shared responsibilities.', examples: 'Trips · Get-togethers · Family events', image: '/images/group-getaway.webp', alt: 'A group of friends unpacking a picnic on a weekend road trip' },
  { id: 'business', icon: BriefcaseBusiness, label: 'Business', title: 'Move work forward, together.', description: 'Coordinate projects, clarify responsibilities and support your team as everyone works toward a shared goal.', examples: 'Team projects · Operations · Launches', image: '/images/business-team.webp', alt: 'Colleagues collaborating around a table in a bright studio office' },
] as const;

const features = [
  { icon: LayoutGrid, title: 'Workspaces', copy: 'Keep personal life, groups and business separate, with the right people in each space.' },
  { icon: ClipboardList, title: 'Plans and tasks', copy: 'Turn ideas into clear plans, actionable tasks and visible responsibilities.' },
  { icon: UsersRound, title: 'Collaboration', copy: 'Give every task a clear assignee and involve the right collaborators.' },
  { icon: HandHelping, title: 'Volunteering and help', copy: 'Claim available tasks or request assistance with a consent-based review process.' },
  { icon: MessagesSquare, title: 'Workspace conversations', copy: 'Keep group discussions and task conversations close to the work.' },
  { icon: MessageCircle, title: 'Private messaging', copy: 'Connect one-to-one through private conversations and accepted requests.' },
  { icon: CircleCheckBig, title: 'Progress tracking', copy: 'Understand what has been completed and what still needs attention.' },
  { icon: Bell, title: 'Notifications', copy: 'Keep up with relevant activity and changes across your circles.' },
] as const;

const steps = [
  { icon: UserRound, title: 'Create your account', copy: 'Register, verify your email and access your personal workspace.' },
  { icon: LayoutGrid, title: 'Choose your circle', copy: 'Organize independently or create or join a shared workspace.' },
  { icon: CalendarCheck, title: 'Make a plan', copy: 'Break your goal into tasks and clarify who is responsible for what.' },
  { icon: MessagesSquare, title: 'Work together', copy: 'Discuss, collaborate, request help and keep everyone aligned.' },
  { icon: CircleCheckBig, title: 'See progress', copy: 'Follow completed work and outstanding commitments as your plan moves forward.' },
] as const;

const questions = [
  { title: 'What is CircleUp?', copy: 'CircleUp is a universal coordination platform that connects people, plans, responsibilities and communication across personal, group and business workspaces.' },
  { title: 'Can I use CircleUp on my own?', copy: 'Yes. A private personal workspace is designed for individual goals, routines and responsibilities. You do not need a group or a team.' },
  { title: 'Can I be part of multiple workspaces?', copy: 'Yes. You can belong to multiple shared workspaces while keeping your personal space separate. Each workspace has its own membership and roles.' },
  { title: 'What is the difference between Group and Business?', copy: 'Group workspaces are designed for friends, family, communities and shared activities. Business workspaces are designed for teams coordinating projects and operations. Both use scoped membership and coordination tools.' },
  { title: 'How does collaboration work?', copy: 'Plans contain tasks with a single primary assignee and optional collaborators. Eligible members can claim unassigned tasks or request assistance, subject to the applicable permissions, consent and review rules.' },
  { title: 'Can I use CircleUp on mobile?', copy: 'CircleUp is designed for the responsive web, iOS and Android. Native apps will be offered when platform validation and release requirements are complete.' },
  { title: 'How is my workspace information protected?', copy: 'CircleUp uses separate personal and shared spaces, workspace-scoped memberships and roles, and consent controls for private conversations. Access is enforced by the backend rather than relying on hidden interface buttons.' },
] as const;

export default function HomePage() {
  return <main id="main-content" tabIndex={-1}>
    <section className="public-shell hero">
      <div className="hero-copy">
        <h1>Bring people, plans and <span>progress together.</span></h1>
        <p>From a weekend trip with friends to the next big business project, CircleUp helps you coordinate what matters, with the people who matter.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#workspaces">Find your circle <ArrowRight size={20} aria-hidden="true"/></a>
          <Link className="button button-secondary" href="/how-it-works">See how it works</Link>
        </div>
        <div className="hero-circles"><span><UserRound size={16} aria-hidden="true"/> Personal</span><span><UsersRound size={16} aria-hidden="true"/> Groups</span><span><BriefcaseBusiness size={16} aria-hidden="true"/> Businesses</span></div>
      </div>
      <figure className="hero-image">
        <Image src="/images/trip-planning.webp" alt="Five friends planning a weekend trip together, sharing ideas around a laptop and travel map" width={1440} height={960} sizes="(max-width: 820px) 100vw, 58vw" preload className="hero-photo"/>
        <figcaption><span className="photo-icon"><CalendarCheck size={21} aria-hidden="true"/></span><span><strong>Good plans bring people together.</strong><small>A weekend away, a family celebration, a shared goal.</small></span></figcaption>
      </figure>
    </section>

    <section className="coordination-strip" aria-label="What CircleUp brings together">
      <div className="public-shell strip-grid">
        <span><ClipboardList size={23} aria-hidden="true"/> Make plans</span>
        <span><UsersRound size={23} aria-hidden="true"/> Share responsibilities</span>
        <span><MessagesSquare size={23} aria-hidden="true"/> Stay connected</span>
        <span><CircleCheckBig size={23} aria-hidden="true"/> See progress</span>
      </div>
    </section>

    <section className="public-shell problem-section">
      <div className="problem-title"><h2>Life happens in many places. <span>Your plans don’t have to.</span></h2><p>Stop losing track of decisions, responsibilities and updates in scattered conversations. Give each part of your life a clear space to move forward.</p></div>
      <div className="problem-list">
        <div><span className="problem-icon"><ClipboardList size={20} aria-hidden="true"/></span><div><h3>Know what needs to happen.</h3><p>Bring the plan and its tasks into one place.</p></div></div>
        <div><span className="problem-icon"><UsersRound size={20} aria-hidden="true"/></span><div><h3>Know who’s responsible.</h3><p>Make ownership clear, without chasing people for updates.</p></div></div>
        <div><span className="problem-icon"><MessageCircle size={20} aria-hidden="true"/></span><div><h3>Keep everyone on the same page.</h3><p>Stay connected to the people and progress behind the plan.</p></div></div>
      </div>
    </section>

    <section className="workspace-section" id="workspaces">
      <div className="public-shell">
        <div className="section-heading workspace-heading"><h2>One platform.<br/><span>All your circles.</span></h2><p>Different parts of your life have different needs. CircleUp gives each one a dedicated space without losing sight of the bigger picture.</p></div>
        <div className="workspace-grid">
          {workspaces.map(({icon: Icon, ...w}) => <article className="workspace-card" id={w.id} key={w.id}>
            <div className="workspace-image"><Image src={w.image} alt={w.alt} width={960} height={640} sizes="(max-width: 820px) 100vw, 33vw" /></div>
            <div className="workspace-body"><div className="workspace-label"><Icon size={19} aria-hidden="true"/>{w.label}</div><h3>{w.title}</h3><p>{w.description}</p><div className="workspace-examples">{w.examples}</div><Link className="workspace-solution-link" href={'/solutions/'+w.id}>Explore {w.label.toLowerCase()} solutions <ArrowRight size={17} aria-hidden="true"/></Link></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="public-shell features-section" id="features">
      <div className="section-heading feature-heading"><div><p className="eyebrow">The coordination toolkit</p><h2>Everything connects to the <span>plan.</span></h2></div><p>Not another place for disconnected tasks or conversations. CircleUp connects the people, the work and the progress that make a plan possible.</p></div>
      <div className="feature-grid">{features.map(({icon: Icon, title, copy}) => <article className="feature" key={title}><span className="feature-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true"/></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <div className="features-more"><Link className="button button-secondary" href="/features">Explore all product features <ArrowRight size={19} aria-hidden="true"/></Link></div>
    </section>

    <section className="how-section" id="how-it-works">
      <div className="public-shell how-layout">
        <div className="how-intro"><p className="eyebrow">How it works</p><h2>From “let’s do this”<br/> to <span>getting it done.</span></h2><p>Whether it’s a trip, a gathering or a product launch, the process stays simple.</p><div className="how-quote"><ArrowDownRight size={24} aria-hidden="true"/><span>One shared goal.<br/><strong>Clear responsibilities.</strong></span></div><Link className="button button-white home-journey-link" href="/how-it-works">See the full journey <ArrowRight size={19} aria-hidden="true"/></Link></div>
        <ol className="steps">{steps.map(({icon: Icon,title,copy},index) => <li key={title}><div className="step-index">{String(index+1).padStart(2,'0')}</div><div className="step-icon"><Icon size={24} aria-hidden="true"/></div><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
      </div>
    </section>

    <section className="public-shell privacy-section" id="privacy-control">
      <div className="privacy-card">
        <div className="privacy-copy"><span className="privacy-symbol"><ShieldCheck size={35} strokeWidth={1.65} aria-hidden="true"/></span><h2>Your space.<br/>Your people. <span>Your control.</span></h2><p>Coordination works better when everyone knows who has access and what they can do.</p><Link className="solution-text-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div>
        <ul className="privacy-list">
          <li><LockKeyhole size={21} aria-hidden="true"/><div><strong>Private personal space</strong><p>Your personal workspace is separate from your shared circles.</p></div></li>
          <li><UsersRound size={21} aria-hidden="true"/><div><strong>Workspace-specific access</strong><p>Membership and roles determine who can view or manage shared work.</p></div></li>
          <li><MessageCircle size={21} aria-hidden="true"/><div><strong>Consent-based conversations</strong><p>Private messaging uses conversation requests and acceptance for new contacts.</p></div></li>
        </ul>
      </div>
    </section>

    <section className="public-shell faq-section" id="faq">
      <div className="faq-heading"><p className="eyebrow">FAQs</p><h2>Good questions.<br/><span>Clear answers.</span></h2><p>A little more about coordinating life and work with CircleUp.</p><Link className="solution-text-link" href="/faq">Browse all FAQs <ArrowRight size={17} aria-hidden="true"/></Link></div>
      <div className="faq-list">{questions.map(({title,copy}) => <details key={title}><summary>{title}<ChevronDown size={20} aria-hidden="true"/></summary><p>{copy}</p></details>)}</div>
    </section>

    <section className="public-shell closing-section">
      <div className="closing-card"><div><h2>Great things happen<br/>when we circle up.</h2><p>Bring your responsibilities, your people and your goals together.</p></div><a className="button button-white" href="#workspaces">Explore your circles <ArrowUpRight size={20} aria-hidden="true"/></a></div>
    </section>
  </main>;
}
