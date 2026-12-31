import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CalendarCheck, CalendarDays, CircleCheckBig, ClipboardList, BriefcaseBusiness, FolderOpen, GraduationCap, LayoutGrid, ListChecks, LockKeyhole, ShieldCheck, Target, UserRound, UsersRound } from 'lucide-react';
import { SolutionFaq, SolutionFeatureList, SolutionHero, SolutionUseCases } from '../../../../components/public/solution-sections';

const title = 'Personal Solutions — A space for your own plans';
const description = 'Organize everyday responsibilities, personal goals, learning and projects with CircleUp’s private personal workspace, plans, tasks, due dates and progress.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const useCases = [
  { icon: CalendarDays, title: 'Everyday responsibilities', copy: 'Organize errands, appointments and the things you need to get done throughout the week.' },
  { icon: Target, title: 'Personal goals', copy: 'Break a bigger goal into manageable steps with a plan you can revisit as you progress.' },
  { icon: GraduationCap, title: 'Learning & development', copy: 'Keep study goals, course tasks, practice sessions and preparation in one personal plan.' },
  { icon: FolderOpen, title: 'Life admin & projects', copy: 'Plan a move, organize important documents or work through a personal project at your own pace.' },
] as const;

const features = [
  { icon: LayoutGrid, title: 'A workspace of your own', copy: 'Your private personal workspace is provisioned when your account is activated. You do not need a group or business team.' },
  { icon: ClipboardList, title: 'Plans that make sense', copy: 'Give each goal a dedicated plan, then break it down into individual tasks with descriptions.' },
  { icon: CalendarCheck, title: 'Clear due dates', copy: 'Add due dates where they help you prioritize and keep track of commitments.' },
  { icon: CircleCheckBig, title: 'See your own progress', copy: 'Update task status and review plan progress to understand what is finished and what comes next.' },
] as const;

const example = [
  { title: 'Define the goal', copy: 'Create a plan called “Complete my course module”.' },
  { title: 'Break it into tasks', copy: 'Read the lesson, complete the practice exercise and prepare revision notes.' },
  { title: 'Choose your deadlines', copy: 'Set a due date for each task where it is useful.' },
  { title: 'Review your progress', copy: 'Update each task as you finish it and review what still needs attention.' },
] as const;

const questions = [
  { title: 'Do I need to belong to a group to use CircleUp?', copy: 'No. Your personal workspace is provisioned when your account is activated. You can organize personal goals and plans without joining a shared workspace.' },
  { title: 'Can I create more than one personal plan?', copy: 'Yes. A personal workspace can contain multiple plans, each with its own tasks and progress. Keep different goals or projects organized separately.' },
  { title: 'Can other CircleUp customers see my personal plans?', copy: 'Your personal workspace is separate from shared workspace memberships. Other CircleUp customers do not become members of your personal workspace by joining your group or business circle.' },
  { title: 'Can I use personal and shared workspaces at the same time?', copy: 'Yes. Keep individual plans in your personal workspace while participating in group or business workspaces with their own memberships and access rules.' },
  { title: 'Can I set due dates and track task completion?', copy: 'Yes. Plans and tasks can have due dates, tasks have statuses, and plan progress helps you review completed work and outstanding responsibilities.' },
] as const;

export default function PersonalSolutionsPage() {
  return <main className="solution-page personal-solution" id="main-content" tabIndex={-1}>
    <SolutionHero label="Personal" title="Make room for" accent="what matters to you." description="Life doesn’t have to be one endless list of things to remember. Give your goals, daily responsibilities and personal projects a private space to move forward." photo={{src:'/images/personal-week.webp',alt:'A man quietly organizing his upcoming week in a notebook at home',width:1440,height:960}} caption="A little clarity makes a big difference." captionDetail="Your time. Your goals. Your space." icon={UserRound} exploreLabel="Explore personal planning"/>

    <section className="solution-benefits" aria-label="Personal workspace benefits"><div className="public-shell solution-benefits-inner">
      <span><LockKeyhole size={22} aria-hidden="true"/> A private workspace</span><span><ListChecks size={22} aria-hidden="true"/> Clear plans and tasks</span><span><CalendarCheck size={22} aria-hidden="true"/> Meaningful deadlines</span><span><CircleCheckBig size={22} aria-hidden="true"/> Visible progress</span>
    </div></section>

    <SolutionUseCases eyebrow="A space for your everyday life" title="Organize what’s important." accent="At your own pace." intro="From small everyday commitments to long-term goals, give the things you want to accomplish a clear plan instead of keeping every detail in your head." items={useCases}/>

    <section className="solution-editorial-band" id="personal-tools">
      <div className="public-shell solution-editorial">
        <figure className="solution-editorial-photo"><Image src="/images/personal-planning.webp" alt="A woman thoughtfully writing personal plans in a notebook by a bright window" width={960} height={640} sizes="(max-width: 820px) 100vw, 46vw"/><figcaption><strong>Small steps make a meaningful difference.</strong><span>Keep the things you want to do where you can see them.</span></figcaption></figure>
        <div><p className="eyebrow">The personal coordination toolkit</p><h2>Less to remember. <span>More to look forward to.</span></h2><p className="solution-lead">Use the tools CircleUp is built around, without having to involve other people in every part of your life.</p><SolutionFeatureList items={features}/></div>
      </div>
    </section>

    <section className="public-shell solution-example" id="personal-example">
      <div className="solution-example-intro"><p className="eyebrow">A personal plan in practice</p><h2>Big goals start with <span>small steps.</span></h2><p>Imagine you want to finish a course module. Here’s how you could use a CircleUp personal workspace to turn that goal into a plan you can follow.</p><Link className="solution-text-link" href="/how-it-works">See the complete CircleUp journey <ArrowRight size={18} aria-hidden="true"/></Link></div>
      <div className="solution-example-panel"><div className="solution-example-head"><span><GraduationCap size={25} aria-hidden="true"/></span><div><p>Illustrative example</p><h3>Complete my course module</h3></div></div><ol className="solution-example-steps">{example.map(({title,copy},i)=><li key={title}><span aria-hidden="true">{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div>
    </section>

    <section className="solution-boundaries">
      <div className="public-shell solution-boundaries-inner"><div><span className="solution-boundaries-icon"><ShieldCheck size={34} aria-hidden="true"/></span><h2>Your plans belong <span>in your space.</span></h2><p>A personal workspace is separate from your shared circles, so your individual responsibilities do not become part of a group’s work simply because you join it.</p><Link className="control-related-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="solution-boundaries-list"><div><LockKeyhole size={24} aria-hidden="true"/><div><h3>Personal by design</h3><p>Your private workspace is provisioned for your account; other customer memberships belong to separate shared spaces.</p></div></div><div><UsersRound size={24} aria-hidden="true"/><div><h3>Separate when you collaborate</h3><p>Join a group or business workspace for shared responsibilities, with its own members and roles.</p></div></div><div><LayoutGrid size={24} aria-hidden="true"/><div><h3>Organize each part of life</h3><p>Keep your individual plans separate without needing another CircleUp account.</p></div></div></div></div>
    </section>

    <section className="public-shell solution-related"><div><p className="eyebrow">Life is bigger than one workspace</p><h2>Personal plans. <span>Shared possibilities.</span></h2><p>When your plans involve other people, choose the right shared circle.</p></div><div className="solution-related-grid"><Link href="/solutions/group" className="solution-related-card"><span className="solution-related-icon"><UsersRound size={24} aria-hidden="true"/></span><div><h3>Group</h3><p>Trips, family plans and get-togethers.</p></div><ArrowRight size={19} aria-hidden="true"/></Link><Link href="/solutions/business" className="solution-related-card"><span className="solution-related-icon"><BriefcaseBusiness size={24} aria-hidden="true"/></span><div><h3>Business</h3><p>Team projects and shared work.</p></div><ArrowRight size={19} aria-hidden="true"/></Link></div></section>

    <SolutionFaq eyebrow="Personal workspace FAQs" title="Make it clear." accent="Make it yours." intro="Answers to common questions about organizing personal life with CircleUp." questions={questions}/>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>Make space for<br/>your next meaningful goal.</h2><p>Discover the features that help you turn plans into progress.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
