import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarCheck, Cake, CircleCheckBig, ClipboardList, HandHelping, HeartHandshake, MailCheck, Map, MessagesSquare, ShieldCheck, UserRound, UsersRound } from 'lucide-react';
import { SolutionFaq, SolutionFeatureList, SolutionHero, SolutionUseCases } from '../../../../components/public/solution-sections';
import './group.css';

const title = 'Group Solutions — Plan meaningful moments together';
const description = 'Coordinate trips, get-togethers, family responsibilities and community activities with CircleUp group workspaces, invitations, shared plans, tasks, collaboration and progress.';
export const metadata: Metadata = {
  title, description,
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.jpg'] },
};

const useCases = [
  { icon: Map, title: 'Trips & getaways', copy: 'Organize transport, accommodation arrangements, activities and the tasks that make your trip possible.' },
  { icon: Cake, title: 'Get-togethers & celebrations', copy: 'Coordinate a birthday, dinner, reunion or hangout — from the guest arrangements to the last detail.' },
  { icon: UsersRound, title: 'Family responsibilities', copy: 'Bring household plans, shared commitments and family activities into one place to coordinate together.' },
  { icon: HeartHandshake, title: 'Communities & clubs', copy: 'Organize community initiatives, volunteer activities, club meetings and the people helping make them happen.' },
] as const;

const features = [
  { icon: MailCheck, title: 'Bring your circle together', copy: 'Create a group workspace and invite the people involved. Members join through accepted invitations.' },
  { icon: ClipboardList, title: 'One plan, clear responsibilities', copy: 'Break shared ideas into actionable tasks. Each task has one primary assignee and can include eligible collaborators.' },
  { icon: HandHelping, title: 'A way to contribute and help', copy: 'Eligible members can claim tasks that have never been assigned. Primary assignees can request assistance with helper consent and the applicable review process.' },
  { icon: MessagesSquare, title: 'Keep the group connected', copy: 'Use workspace conversations and task comments to discuss arrangements, updates and relevant resources.' },
  { icon: CircleCheckBig, title: 'Know what is ready', copy: 'Follow task status and plan progress, so the group knows which arrangements still need attention.' },
] as const;

const example = [
  { title: 'Create your get-together plan', copy: 'Invite the friends involved to your group workspace and create a plan for Saturday.' },
  { title: 'Divide the responsibilities', copy: 'Add tasks for the venue arrangements, food, drinks, setup and activities, with due dates where useful.' },
  { title: 'Share the work', copy: 'Assign tasks to a responsible member, add collaborators, or request eligible assistance when someone needs help.' },
  { title: 'Keep everyone in the loop', copy: 'Discuss changes, review task status and check what is ready before the get-together.' },
] as const;

const questions = [
  { title: 'What is a group workspace?', copy: 'A group workspace is a shared space for friends, families, clubs and communities to coordinate plans and responsibilities. It has its own members, roles, plans, tasks and conversations.' },
  { title: 'How do friends or family members join my group?', copy: 'A workspace owner or admin can send an invitation. A verified active customer with the matching email can accept a valid invitation and join the group as a member.' },
  { title: 'Can someone volunteer to take a task?', copy: 'Yes, an eligible active member can claim a task that has never been assigned. Only one member wins the claim; task reassignment follows separate authorization rules.' },
  { title: 'Can people help without taking over the task?', copy: 'Yes. A primary assignee can request help from another eligible member. Assistance follows helper consent and applicable review rules, while the primary task responsibility remains clear.' },
  { title: 'Can we discuss our plans inside the group?', copy: 'Yes. Workspace chat and task comments keep discussions associated with the right shared space and work. Private conversations remain separate and subject to their own consent controls.' },
  { title: 'Will group members see my personal workspace?', copy: 'No. Joining a group does not make its members part of your private personal workspace. Each shared workspace has its own membership and access boundaries.' },
] as const;

export default function GroupSolutionsPage() {
  return <main className="solution-page group-solution" id="main-content" tabIndex={-1}>
    <SolutionHero label="Group" title="Good times start with" accent="a shared plan." description="From a weekend trip with your friends to a family celebration or community project, bring the right people, responsibilities and conversations together — and enjoy what you planned." photo={{src:'/images/group-gathering.webp',alt:'Friends enjoying a planned outdoor get-together around a shared meal',width:1440,height:960}} caption="Less chasing. More moments together." captionDetail="Plan the get-together, then enjoy it." icon={UsersRound} exploreLabel="Explore group planning"/>

    <section className="solution-benefits" aria-label="Group workspace benefits"><div className="public-shell solution-benefits-inner">
      <span><UsersRound size={22} aria-hidden="true"/> Shared group workspaces</span><span><ClipboardList size={22} aria-hidden="true"/> Plans and responsibilities</span><span><HandHelping size={22} aria-hidden="true"/> Collaboration and help</span><span><CircleCheckBig size={22} aria-hidden="true"/> Visible group progress</span>
    </div></section>

    <SolutionUseCases eyebrow="For the people you bring together" title="Different circles." accent="Memorable moments." intro="Whether you’re making memories with friends, organizing family life or bringing your community together, give every shared activity a place to move forward." items={useCases}/>

    <section className="solution-editorial-band" id="group-tools">
      <div className="public-shell solution-editorial group-editorial">
        <div className="group-photo-pair">
          <figure className="solution-editorial-photo"><Image src="/images/trip-planning.webp" alt="Friends around a laptop, a notebook and a map planning a trip together" width={1440} height={960} sizes="(max-width: 820px) 100vw, 46vw"/><figcaption><strong>Make the plan together.</strong><span>Share ideas, agree on the details and clarify responsibilities.</span></figcaption></figure>
          <figure className="solution-editorial-photo"><Image src="/images/group-getaway.webp" alt="Friends enjoying a road trip and outdoor picnic together" width={960} height={640} sizes="(max-width: 820px) 100vw, 46vw"/><figcaption><strong>Make the moments happen.</strong><span>Spend less time finding updates and more time together.</span></figcaption></figure>
        </div>
        <div><p className="eyebrow">The group coordination toolkit</p><h2>The plan belongs <span>to the whole circle.</span></h2><p className="solution-lead">Give everyone a shared place to coordinate the details, with clear task ownership and the freedom to contribute when help is needed.</p><SolutionFeatureList items={features}/></div>
      </div>
    </section>

    <section className="public-shell solution-example" id="group-example">
      <div className="solution-example-intro"><p className="eyebrow">A group plan in practice</p><h2>From “let’s meet up” <span>to a day to remember.</span></h2><p>Imagine your friends decide to organize a Saturday get-together. Here’s how a CircleUp group workspace can help the whole circle turn the idea into a shared plan.</p><Link className="solution-text-link" href="/how-it-works">See the complete CircleUp journey <ArrowRight size={18} aria-hidden="true"/></Link></div>
      <div className="solution-example-panel"><div className="solution-example-head"><span><CalendarCheck size={25} aria-hidden="true"/></span><div><p>Illustrative example</p><h3>Saturday get-together</h3></div></div><ol className="solution-example-steps">{example.map(({title,copy},i)=><li key={title}><span aria-hidden="true">{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div>
    </section>

    <section className="solution-boundaries">
      <div className="public-shell solution-boundaries-inner"><div><span className="solution-boundaries-icon"><ShieldCheck size={34} aria-hidden="true"/></span><h2>Shared plans. <span>Clear boundaries.</span></h2><p>Every group has its own members, roles and responsibilities. CircleUp keeps access tied to the circle and the permissions people have within it.</p><Link className="control-related-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link></div><div className="solution-boundaries-list"><div><MailCheck size={24} aria-hidden="true"/><div><h3>Invitations to the right circle</h3><p>Owners and admins invite members. Accepted invitations establish membership in the shared workspace.</p></div></div><div><UsersRound size={24} aria-hidden="true"/><div><h3>Workspace-specific roles</h3><p>Owner, admin and member roles govern the actions people can take, including workspace and member management.</p></div></div><div><HandHelping size={24} aria-hidden="true"/><div><h3>Clear ownership and consent</h3><p>Task claims have one winner, and assistance uses eligible helpers, explicit consent and the applicable review process.</p></div></div></div></div>
    </section>

    <section className="public-shell solution-related"><div><p className="eyebrow">One account, different circles</p><h2>Shared moments. <span>Individual goals.</span></h2><p>Keep your personal plans separate from the people you coordinate with, and choose a business workspace for your team’s work.</p></div><div className="solution-related-grid"><Link href="/solutions/personal" className="solution-related-card" data-tone="personal"><span className="solution-related-icon"><UserRound size={24} aria-hidden="true"/></span><div><h3>Personal</h3><p>Everyday responsibilities and individual goals.</p></div><ArrowRight size={19} aria-hidden="true"/></Link><Link href="/solutions/business" className="solution-related-card"><span className="solution-related-icon"><BriefcaseBusiness size={24} aria-hidden="true"/></span><div><h3>Business</h3><p>Team projects and shared work.</p></div><ArrowRight size={19} aria-hidden="true"/></Link></div></section>

    <SolutionFaq eyebrow="Group workspace FAQs" title="Better together." accent="Without the guesswork." intro="Answers to common questions about planning with friends, family and communities." questions={questions}/>
    <section className="public-shell closing-section"><div className="closing-card"><div><h2>Good plans make<br/>great memories.</h2><p>Discover the tools that help your circle coordinate together.</p></div><Link className="button button-white" href="/features">Explore product features <ArrowUpRight size={20} aria-hidden="true"/></Link></div></section>
  </main>;
}
