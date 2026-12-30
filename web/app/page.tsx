import { ArrowRight, ArrowUpRight, Bell, BriefcaseBusiness, CalendarCheck, Check, CheckCircle2, ChevronDown, CircleCheckBig, ClipboardList, Clock3, Command, HandHelping, LayoutGrid, MessageCircle, MessagesSquare, Plus, UserRound, UsersRound } from 'lucide-react';
import { PublicHeader, Wordmark } from './components/public-header';

const features = [
  { icon: ClipboardList, title: 'Plan with purpose', description: 'Turn ideas into clear plans, break them into tasks and keep track of what is moving forward.' },
  { icon: CircleCheckBig, title: 'Know who does what', description: 'Give tasks a clear owner, bring collaborators in where needed and see what still needs attention.' },
  { icon: HandHelping, title: 'Help when it matters', description: 'Claim available tasks or request assistance, with a clear review process that respects everyone’s consent.' },
  { icon: MessagesSquare, title: 'Keep conversations in context', description: 'Discuss tasks and coordinate in your group or business workspace instead of losing updates in scattered chats.' },
  { icon: MessageCircle, title: 'Connect privately', description: 'Coordinate one-to-one through private conversations, with conversation requests and consent controls for new contacts.' },
  { icon: Bell, title: 'Stay up to date', description: 'Follow relevant activity and notifications, so you know what needs your attention without chasing every update.' },
] as const;

const workspaces = [
  { icon: UserRound, name: 'Personal', subtitle: 'Make time for what matters.', copy: 'Organize your goals, routines, errands and everyday commitments in your own private space.', examples: ['Personal goals', 'Daily routines', 'Life admin'], className: 'personal' },
  { icon: UsersRound, name: 'Group', subtitle: 'Bring your people together.', copy: 'Coordinate shared events, responsibilities and projects with friends, family, communities or clubs.', examples: ['Family plans', 'Events', 'Community projects'], className: 'group' },
  { icon: BriefcaseBusiness, name: 'Business', subtitle: 'Keep the whole team aligned.', copy: 'Give teams a shared place to organize work, assign responsibilities and follow progress together.', examples: ['Team projects', 'Operations', 'Product launches'], className: 'business' },
] as const;

const steps = [
  { number: '01', icon: LayoutGrid, title: 'Choose your workspace', copy: 'Start in your personal space or create a shared workspace for your group or business.' },
  { number: '02', icon: CalendarCheck, title: 'Create a plan', copy: 'Set a shared goal, add clear tasks and assign responsibilities to the right people.' },
  { number: '03', icon: CircleCheckBig, title: 'Make progress together', copy: 'Track completed work, coordinate with collaborators and celebrate what you achieve.' },
];

const faqs = [
  { question: 'What is CircleUp?', answer: 'CircleUp is a coordination platform being developed by SmartNOVA Vertex Technologies Limited. It brings plans, tasks, people and conversations together for personal, group and business use.' },
  { question: 'Do I need a team to use CircleUp?', answer: 'No. A personal workspace is designed for your individual goals and responsibilities. Shared group and business workspaces are designed for collaborative use.' },
  { question: 'Can I belong to more than one workspace?', answer: 'Yes. CircleUp is built around a personal space and shared workspaces. Access to each shared workspace depends on membership and the permissions granted there.' },
  { question: 'Can I use CircleUp on my phone?', answer: 'CircleUp is being built for the web, iOS and Android. The mobile and account experiences will be released after their development and validation are complete.' },
  { question: 'When can I create an account?', answer: 'The public website is an early preview. Registration and sign-in will be introduced after the customer authentication experience is implemented and tested.' },
];

function WorkspacePreview() {
  const tasks = [
    ['Finalize event schedule', 'Amara', true],
    ['Book the venue', 'You', true],
    ['Confirm guest list', 'Daniel', true],
    ['Share event details', 'You', false],
  ] as const;
  return <figure className="preview-wrap" aria-label="Illustration of the CircleUp workspace and task experience">
    <div className="preview-stage" aria-hidden="true">
      <div className="preview-glow"/>
      <div className="dashboard-demo">
        <div className="demo-sidebar">
          <div className="mini-brand"><Command size={16}/> circleup<span>.</span></div>
          <span className="mini-label">WORKSPACES</span>
          <div className="mini-nav"><UserRound size={13}/> Personal</div>
          <div className="mini-nav mini-current"><UsersRound size={13}/> Weekend crew</div>
          <div className="mini-nav"><BriefcaseBusiness size={13}/> Studio team</div>
          <div className="mini-divider"/>
          <div className="mini-nav"><LayoutGrid size={13}/> Overview</div>
          <div className="mini-nav"><ClipboardList size={13}/> Plans</div>
          <div className="mini-nav"><MessageCircle size={13}/> Messages</div>
          <div className="mini-profile"><span className="mini-avatar">JD</span><span>Jordan D.<small>My account</small></span></div>
        </div>
        <div className="demo-main">
          <div className="demo-top"><span>Weekend crew <ChevronDown size={12}/></span><Bell size={15}/></div>
          <div className="demo-body">
            <div className="demo-heading"><div><span className="mini-label">GROUP WORKSPACE</span><h3>Summer meetup</h3><p>Let’s get everything ready.</p></div><span className="mini-add"><Plus size={12}/> Task</span></div>
            <div className="demo-progress">
              <div><span>Plan progress</span><strong>75%</strong></div>
              <div className="demo-track"><span/></div>
              <small>3 of 4 tasks completed</small>
            </div>
            <div className="demo-list-title">Tasks <span>Assignee</span></div>
            {tasks.map(([task, assignee, done], index) => <div className="demo-task" key={task}>
              <span className={done ? 'demo-check complete' : 'demo-check'}>{done && <Check size={11}/>}</span>
              <span className={done ? 'demo-task-done' : ''}>{task}</span>
              <span className={'assignee assignee-' + index}><span>{assignee[0]}</span>{assignee}</span>
            </div>)}
            <div className="demo-footer"><Clock3 size={12}/> Your next task: share event details</div>
          </div>
        </div>
      </div>
      <div className="floating-update"><div className="floating-icon"><CheckCircle2 size={22}/></div><div><strong>Progress made!</strong><small>Guest list confirmed</small></div></div>
    </div>
    <figcaption>Product concept · Illustrative workspace and sample data</figcaption>
  </figure>;
}

export default function Home() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <PublicHeader/>
    <main id="main-content" tabIndex={-1}>
      <section className="hero-section section-shell">
        <div className="hero-content">
          <div className="eyebrow"><span className="status-dot"/> Public product preview</div>
          <h1>Bring it all <em>together.</em></h1>
          <p className="hero-description">From everyday plans to shared projects, CircleUp brings your people, tasks and progress into one clear space.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#features">Explore features <ArrowRight size={19} aria-hidden="true"/></a>
            <a className="button button-secondary" href="#how-it-works">See how it works</a>
          </div>
          <div className="hero-meta"><span><CheckCircle2 size={17} aria-hidden="true"/> Personal</span><span><CheckCircle2 size={17} aria-hidden="true"/> Groups</span><span><CheckCircle2 size={17} aria-hidden="true"/> Businesses</span></div>
        </div>
        <WorkspacePreview/>
      </section>

      <div className="value-strip"><div className="section-shell value-inner">
        <span><ClipboardList size={22} aria-hidden="true"/> Clearer plans</span>
        <span><UsersRound size={22} aria-hidden="true"/> Better coordination</span>
        <span><CircleCheckBig size={22} aria-hidden="true"/> Visible progress</span>
      </div></div>

      <section className="section-shell content-section" id="workspaces">
        <div className="section-heading">
          <h2>One account. A space for everything.</h2>
          <p>Different parts of your life need different kinds of coordination. Keep them organized without mixing them up.</p>
        </div>
        <div className="workspace-grid">
          {workspaces.map(({icon: Icon, ...workspace}) => <article className={`workspace-card ${workspace.className}`} key={workspace.name}>
            <div className="workspace-icon"><Icon size={25} strokeWidth={1.8} aria-hidden="true"/></div>
            <p className="workspace-name">{workspace.name}</p>
            <h3>{workspace.subtitle}</h3>
            <p>{workspace.copy}</p>
            <ul className="example-list">{workspace.examples.map(example => <li key={example}>{example}</li>)}</ul>
          </article>)}
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-shell content-section">
          <div className="section-heading feature-heading">
            <h2>Everything you need to move forward, together.</h2>
            <p>CircleUp connects the work, the people and the conversations behind every plan.</p>
          </div>
          <div className="feature-grid">{features.map(({icon: Icon, title, description}) => <article className="feature-card" key={title}>
            <div className="feature-icon"><Icon size={23} strokeWidth={1.8} aria-hidden="true"/></div>
            <h3>{title}</h3><p>{description}</p>
          </article>)}</div>
        </div>
      </section>

      <section className="section-shell content-section" id="how-it-works">
        <div className="section-heading centered">
          <p className="section-kicker">How it works</p>
          <h2>Start simple. Stay in sync.</h2>
          <p>Three steps from an idea to meaningful progress.</p>
        </div>
        <div className="steps-grid">{steps.map(({number, icon: Icon, title, copy}) => <article className="step" key={number}>
          <div className="step-top"><span className="step-icon"><Icon size={25} aria-hidden="true"/></span><span className="step-number">{number}</span></div>
          <h3>{title}</h3><p>{copy}</p>
        </article>)}</div>
      </section>

      <section className="section-shell faq-section" id="faq">
        <div className="faq-heading">
          <p className="section-kicker">Frequently asked questions</p>
          <h2>A little more about CircleUp.</h2>
          <p>What to know before you get started.</p>
        </div>
        <div className="faq-list">{faqs.map(({question, answer}) => <details key={question}>
          <summary>{question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{answer}</p>
        </details>)}</div>
      </section>
      <section className="section-shell closing-section"><div className="closing-card">
        <div><h2>Good things happen when people circle up.</h2><p>CircleUp is currently in development. Explore what we’re building while account access is being prepared.</p></div>
        <a className="button button-white" href="#features">Explore CircleUp <ArrowUpRight size={19} aria-hidden="true"/></a>
      </div></section>
    </main>
    <footer className="public-footer"><div className="section-shell footer-inner">
      <div><a className="home-link" href="#top" aria-label="CircleUp home"><Wordmark/></a><p>Bring people, plans and progress together.</p></div>
      <nav className="footer-nav" aria-label="Footer navigation"><a href="#features">Features</a><a href="#workspaces">Workspaces</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>
    </div><div className="section-shell footer-bottom"><span>© 2026 SmartNOVA Vertex Technologies Limited.</span><span>Public website preview</span></div></footer>
  </>;
}
