import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Info, Mail, Scale, ShieldCheck } from 'lucide-react';
import '../privacy-policy/privacy-policy.css';

const title = 'Terms of Service';
const description = 'Read the draft CircleUp Terms of Service covering account responsibilities, workspaces, collaboration, acceptable conduct, content, privacy, service availability and consumer rights.';
export const metadata: Metadata = {
  title, description,
  robots: { index: false, follow: false },
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary', title, description, images: ['/opengraph-image.jpg'] },
};

const sections = [
  ['agreement', 'About these terms'],
  ['eligibility', 'Eligibility and accounts'],
  ['service', 'Using the service'],
  ['workspaces', 'Workspaces and roles'],
  ['collaboration', 'Plans and collaboration'],
  ['conduct', 'Acceptable conduct'],
  ['content', 'Your content and rights'],
  ['privacy', 'Privacy and communications'],
  ['availability', 'Availability and third parties'],
  ['fees', 'Fees and subscriptions'],
  ['account-controls', 'Access and account closure'],
  ['responsibility', 'Responsibility and legal rights'],
  ['disputes', 'Complaints and disputes'],
  ['updates', 'Updates and contact'],
] as const;

const email = 'smartnovavertextechnologies@gmail.com';
const termsMail = `mailto:${email}?subject=${encodeURIComponent('CircleUp — Terms of Service enquiry')}`;

function TermsSection({ id, title, children }: { id: typeof sections[number][0]; title: string; children: ReactNode }) {
  const index = sections.findIndex(section => section[0] === id) + 1;
  return <section className="policy-section" id={id} aria-labelledby={id+'-title'}>
    <h2 id={id+'-title'}><span className="policy-section-number">{String(index).padStart(2,'0')}</span>{title}</h2>
    {children}
  </section>;
}

export default function TermsPage() {
  return <main className="policy-page terms-page" id="main-content" tabIndex={-1}>
    <section className="policy-hero-band" aria-labelledby="policy-title">
      <div className="public-shell policy-hero">
        <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Terms of Service</span></nav>
        <div className="policy-hero-grid">
          <div><p className="policy-label"><Scale size={20} aria-hidden="true"/> Legal &amp; service terms</p>
            <h1 id="policy-title">Terms of <span>Service.</span></h1>
            <p className="policy-lead">Understand the responsibilities, permissions and expectations that help everyone use CircleUp fairly and confidently.</p>
            <div className="policy-meta"><FileText size={18} aria-hidden="true"/><span>Draft for review · Not yet in effect</span></div>
          </div>
          <aside className="policy-hero-contact" aria-labelledby="policy-contact-heading">
            <span className="policy-contact-icon"><Mail size={25} aria-hidden="true"/></span>
            <h2 id="policy-contact-heading">Questions about the terms?</h2>
            <p>Contact the company behind CircleUp for questions or concerns about service terms.</p>
            <a className="solution-text-link" href={termsMail}>Contact us about the terms <ArrowUpRight size={18} aria-hidden="true"/></a>
            <Link className="policy-hero-resource" href="/privacy-policy">Read the draft Privacy Policy <ArrowRight size={16} aria-hidden="true"/></Link>
          </aside>
        </div>
      </div>
    </section>
    <div className="public-shell policy-document">
      <aside className="policy-sidebar">
        <nav aria-label="Terms of service contents">
          <h2>On this page</h2>
          <ol>{sections.map(([id,label],index)=><li key={id}><a href={'#'+id}><span>{String(index+1).padStart(2,'0')}</span>{label}</a></li>)}</ol>
        </nav>
        <Link href="/privacy-policy" className="policy-side-note"><ShieldCheck size={20} aria-hidden="true"/><span><strong>Privacy Policy</strong><small>Understand how personal information is intended to be handled.</small></span><ArrowRight size={16} aria-hidden="true"/></Link>
      </aside>
      <article className="policy-body" aria-label="Draft CircleUp Terms of Service">
        <div className="policy-draft-note"><Info size={22} aria-hidden="true"/><div><strong>About this draft</strong><p>These proposed terms are available for review only. They are not an effective agreement, and browsing this page does not constitute acceptance. Eligibility, commercial terms, account termination, governing law, dispute arrangements and final legal wording require approval before launch.</p></div></div>
        <TermsSection id="agreement" title="About these terms">
          <p>CircleUp is a coordination platform developed by <strong>SmartNOVA Vertex Technologies Limited</strong> (the company). These proposed terms describe the intended conditions for use of its public website and customer-facing web and mobile services, once the relevant services are made available.</p>
          <p>The finalized terms will identify the applicable contracting entity, their effective date, how users accept them and any service-specific terms. They should be read alongside the applicable Privacy Policy and any separately approved acceptable-use or commercial terms. The current <Link href="/privacy-policy">draft Privacy Policy</Link> is not an effective notice.</p>
        </TermsSection>
        <TermsSection id="eligibility" title="Eligibility and accounts">
          <p>Users should provide accurate account information and verify their email before accessing protected account functionality. Account credentials are personal; keep them secure, avoid sharing them, and notify the company of suspected unauthorized access.</p>
          <p>Use a personal account for your own identity. If you act on behalf of an organization, you should have the authority to do so. A customer workspace role does not grant access to CircleUp's internal management systems.</p>
          <div className="policy-inline-note"><strong>Age eligibility pending.</strong> A minimum age, legal capacity requirements and any applicable guardian authorization procedures must be approved and communicated before offering the service to children. The draft does not establish an age threshold or require proof documents through this page.</div>
        </TermsSection>
        <TermsSection id="service" title="Using the service">
          <p>CircleUp is designed to help people organize personal commitments, shared activities and business projects through workspaces, plans, tasks, collaboration and communications. Access to a feature depends on its availability, applicable permissions and the state of the relevant account or workspace.</p>
          <p>CircleUp helps you coordinate activities; the participants themselves remain responsible for their decisions, commitments, agreements and real-world arrangements. The reviewed product is not a booking, payment, lending, insurance or emergency-response service. Do not rely on a notification or task deadline as your only means of communicating urgent matters.</p>
          <Link className="solution-text-link" href="/how-it-works">Learn how CircleUp works <ArrowRight size={17} aria-hidden="true"/></Link>
        </TermsSection>
        <TermsSection id="workspaces" title="Workspaces and roles">
          <p>Personal workspaces are distinct from shared spaces. Group and business workspaces rely on membership and scoped permissions. Invitations to shared workspaces are email-bound and require an eligible verified customer to accept; membership alone does not provide access to a person's private workspace.</p>
          <dl className="policy-data-list">
            <div><dt>Owner</dt><dd>Has the permitted workspace ownership and management responsibilities, including eligible invitation and role actions. Ownership transfers require an eligible recipient's acceptance.</dd></div>
            <div><dt>Admin</dt><dd>Assists with authorized workspace administration and coordination. An admin does not acquire the owner's ownership-transfer or role-changing authority.</dd></div>
            <div><dt>Member</dt><dd>Participates in authorized plans, tasks and conversations. Permissions are limited to the applicable workspace, role and resource state.</dd></div>
          </dl>
          <p>Workspace managers should invite and remove members responsibly, share information only when appropriate, and respect other participants' privacy and permissions. Owners cannot simply leave without following applicable ownership and workspace controls.</p>
        </TermsSection>
        <TermsSection id="collaboration" title="Plans and collaboration">
          <p>Tasks have at most one primary assignee, and may have eligible collaborators or consenting helpers. A helper or collaborator does not automatically take over the primary assignee's responsibilities. Assignments, completion and reassignment are governed by existing permissions.</p>
          <p>Eligible active members may claim an unassigned task. Assistance requests require the helper's acceptance, and the approved review process may include a time-based decision if current eligibility, consent and other conditions remain satisfied. A declined request cannot be automatically approved.</p>
          <p>When members leave or are removed, unfinished responsibilities may be unassigned for reassignment while approved completed and historical work remains associated with the workspace. Archiving or removing records does not necessarily permanently erase them.</p>
        </TermsSection>
        <TermsSection id="conduct" title="Acceptable conduct">
          <p>Everyone using CircleUp should respect other people's safety, rights and boundaries. The proposed baseline expectations prohibit:</p>
          <ul className="policy-rights"><li>Using the service for unlawful activity, fraud, impersonation or deceptive behavior.</li><li>Harassment, threats, discrimination, exploitation or sharing content that violates another person's rights.</li><li>Inviting, messaging or sharing another person's information without appropriate authorization, or bypassing blocks and consent controls.</li><li>Accessing an account, workspace, conversation or resource without authorization, interfering with service operation, or distributing harmful files or spam.</li></ul>
          <p>Use the applicable reporting and blocking controls when available. Read the separate <Link href="/acceptable-use">draft Acceptable Use Policy</Link>; these draft expectations do not expand backend enforcement powers or authorize unrestricted access to private information.</p>
        </TermsSection>
        <TermsSection id="content" title="Your content and rights">
          <p>Subject to the rights of others, you retain the rights you have in the material you contribute. You should have authority to upload, share or otherwise provide that material, and respect the ownership and confidentiality rights of other people or organizations. Do not post content that you are not entitled to share.</p>
          <p>The proposed service permission is limited to handling, storing and displaying your content as necessary to provide the authorized functionality, address legitimate security or legal requirements, and fulfill applicable service obligations. The final content licence, scope, duration and any necessary provider permissions require legal approval. Sharing content does not by itself make the company its owner.</p>
          <p>Rights in CircleUp's software, branding and company-produced materials remain with their respective owners. The proposed access permission does not transfer ownership of the service or its intellectual property.</p>
        </TermsSection>
        <TermsSection id="privacy" title="Privacy and communications">
          <p>Personal and shared workspace data have defined access boundaries. Private conversations use participant eligibility and consent rules; ordinary workspace roles do not grant private message access. Case-specific review of eligible reported content is distinct from routine access to conversations.</p>
          <p>Use only the information necessary for your coordination. Do not share passwords, verification codes, unauthorized personal data or sensitive information with support or other members. The handling of information, rights requests and retention requires the separately approved Privacy Policy.</p>
          <Link className="solution-text-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link>
        </TermsSection>
        <TermsSection id="availability" title="Availability and third parties">
          <p>Feature access may depend on technical availability, approved providers, account or workspace eligibility, and platform or device compatibility. The public website does not promise that every described feature is live. Some file, delivery and lifecycle capabilities remain subject to release gates.</p>
          <p>Links to external services or an email application can take you outside CircleUp. Those services may have their own terms and privacy practices. No uptime percentage, service-level agreement or support response deadline is offered in this draft. Final operating commitments and outage procedures must be confirmed.</p>
        </TermsSection>
        <TermsSection id="fees" title="Fees and subscriptions">
          <p>CircleUp's commercial model has not been approved for these terms. No subscription price, payment schedule, trial length, auto-renewal, cancellation period or refund entitlement is established by this draft.</p>
          <p>If paid services are introduced, the final purchase terms should clearly explain the charge, billing period, tax treatment where applicable, renewal, cancellation, changes and refund provisions before a user agrees to pay. Applicable statutory consumer rights will be preserved.</p>
        </TermsSection>
        <TermsSection id="account-controls" title="Access and account closure">
          <p>Account and workspace access depends on verification, permissions and applicable states. Customers can use supported sign-out and session controls. Eligible workspace members can leave or be removed subject to workspace ownership and historical-record rules.</p>
          <p>Reports and supported moderation outcomes are governed by authorized, case-specific review. Eligible authors or original reporters may use supported appeal processes when available; filing an appeal does not itself reverse a decision.</p>
          <p>Account deactivation, permanent closure, notice, reinstatement, data export and retention or erasure procedures must be approved before becoming effective. The draft does not grant new suspension or termination powers or promise immediate data deletion.</p>
        </TermsSection>
        <TermsSection id="responsibility" title="Responsibility and legal rights">
          <p>Participants are responsible for their own real-world decisions and arrangements. The company remains responsible for obligations and standards applicable to its own provision of the service. Nothing in these proposed terms is intended to remove rights, remedies or duties that cannot lawfully be excluded.</p>
          <p>Any warranty, limitation of liability, risk allocation or contractual remedy must be reviewed for fairness, clarity and compatibility with applicable law before these terms become effective. No blanket disclaimer, liability cap, unilateral indemnity or waiver of consumer protections has been approved in this draft.</p>
        </TermsSection>
        <TermsSection id="disputes" title="Complaints and disputes">
          <p>For a service concern, contact the company using the address below. Describe the issue and the resolution you seek, without sending account credentials or unnecessary sensitive information.</p>
          <p>Applicable statutory complaint and dispute channels remain available. In Nigeria, the <a href="https://fccpc.gov.ng/" target="_blank" rel="noopener noreferrer">Federal Competition and Consumer Protection Commission (opens in a new tab)</a> provides consumer protection information. The final governing-law, jurisdiction and dispute-resolution clauses require legal approval. This draft does not impose mandatory arbitration, an exclusive court or an abbreviated claims deadline.</p>
        </TermsSection>
        <TermsSection id="updates" title="Updates and contact">
          <p>Approved terms will have a version and effective date. Material changes should be communicated appropriately before they take effect, with further acceptance when required. No change to the draft is deemed accepted merely by visiting this page.</p>
          <p>Questions about these proposed terms or the service can be sent to SmartNOVA Vertex Technologies Limited:</p>
          <div className="policy-contact-card"><span className="policy-contact-icon"><Mail size={24} aria-hidden="true"/></span><div><strong>Service and legal enquiries</strong><a href={termsMail}>{email}</a></div><a className="button button-primary" href={termsMail}>Open email app <ArrowUpRight size={17} aria-hidden="true"/></a></div>
          <Link className="solution-text-link" href="/contact">Visit Contact Us <ArrowRight size={17} aria-hidden="true"/></Link>
        </TermsSection>
        <a className="policy-back-top" href="#policy-title">Back to top <ArrowDown size={17} aria-hidden="true"/></a>
      </article>
    </div>
  </main>;
}
