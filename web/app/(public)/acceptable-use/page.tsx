import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Flag, HeartHandshake, Info, Mail, Scale } from 'lucide-react';
import '../privacy-policy/privacy-policy.css';

const title = 'Acceptable Use Policy';
const description = 'Read CircleUp’s draft Acceptable Use Policy covering respectful collaboration, prohibited conduct, privacy and consent, account safety, reporting, moderation and appeals.';
export const metadata: Metadata = {
  title, description,
  robots: { index: false, follow: false },
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary', title, description, images: ['/opengraph-image.jpg'] },
};

const sections = [
  ['scope', 'Scope and expectations'],
  ['respect', 'Respect and personal safety'],
  ['harmful-content', 'Harmful and unlawful content'],
  ['honesty', 'Honesty and fraud prevention'],
  ['privacy-consent', 'Privacy and consent'],
  ['workspace-conduct', 'Workspace responsibilities'],
  ['tasks-conduct', 'Plans, tasks and assistance'],
  ['account-security', 'Account and service security'],
  ['content-rights', 'Content and intellectual property'],
  ['reporting', 'Reporting concerns'],
  ['moderation', 'Moderation and enforcement'],
  ['appeals', 'Appeals and fair review'],
  ['updates', 'Policy changes and contact'],
] as const;

const email = 'smartnovavertextechnologies@gmail.com';
const safetyMail = `mailto:${email}?subject=${encodeURIComponent('CircleUp — Acceptable use or safety concern')}`;

function UseSection({ id, title, children }: { id: typeof sections[number][0]; title: string; children: ReactNode }) {
  const index = sections.findIndex(section => section[0] === id) + 1;
  return <section className="policy-section" id={id} aria-labelledby={id+'-title'}>
    <h2 id={id+'-title'}><span className="policy-section-number">{String(index).padStart(2,'0')}</span>{title}</h2>
    {children}
  </section>;
}

export default function AcceptableUsePage() {
  return <main className="policy-page acceptable-use-page" id="main-content" tabIndex={-1}>
    <section className="policy-hero-band" aria-labelledby="policy-title">
      <div className="public-shell policy-hero">
        <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Acceptable Use Policy</span></nav>
        <div className="policy-hero-grid">
          <div><p className="policy-label"><HeartHandshake size={20} aria-hidden="true"/> Safety &amp; responsible use</p>
            <h1 id="policy-title">Acceptable <span>Use Policy.</span></h1>
            <p className="policy-lead">A shared understanding of responsible behavior, personal boundaries and fair collaboration across every CircleUp workspace.</p>
            <div className="policy-meta"><FileText size={18} aria-hidden="true"/><span>Draft for review · Not yet in effect</span></div>
          </div>
          <aside className="policy-hero-contact" aria-labelledby="policy-contact-heading">
            <span className="policy-contact-icon"><Flag size={25} aria-hidden="true"/></span>
            <h2 id="policy-contact-heading">Have a safety concern?</h2>
            <p>Understand the proposed reporting process or contact the company about a concern.</p>
            <a className="solution-text-link" href="#reporting">How to raise a concern <ArrowDown size={18} aria-hidden="true"/></a>
            <Link className="policy-hero-resource" href="/contact">Visit Contact Us <ArrowRight size={16} aria-hidden="true"/></Link>
          </aside>
        </div>
      </div>
    </section>
    <div className="public-shell policy-document">
      <aside className="policy-sidebar">
        <nav aria-label="Acceptable use policy contents">
          <h2>On this page</h2>
          <ol>{sections.map(([id,label],index)=><li key={id}><a href={'#'+id}><span>{String(index+1).padStart(2,'0')}</span>{label}</a></li>)}</ol>
        </nav>
        <Link href="/terms" className="policy-side-note"><Scale size={20} aria-hidden="true"/><span><strong>Terms of Service</strong><small>Read the proposed conditions for using CircleUp.</small></span><ArrowRight size={16} aria-hidden="true"/></Link>
      </aside>
      <article className="policy-body" aria-label="Draft CircleUp Acceptable Use Policy">
        <div className="policy-draft-note"><Info size={22} aria-hidden="true"/><div><strong>About this draft</strong><p>This proposed policy describes conduct expectations for CircleUp and the existing design of reporting and review. It is not yet in effect, does not create additional enforcement powers, and does not constitute agreement by browsing. The company must approve the policy and operational escalation process before launch.</p></div></div>
        <UseSection id="scope" title="Scope and expectations">
          <p>CircleUp, developed by <strong>SmartNOVA Vertex Technologies Limited</strong>, is designed for personal coordination, group activities and business collaboration. The proposed policy applies to participation through the website and enabled web or mobile services, including workspaces, invitations, plans, tasks, discussions, messages and authorized attachments.</p>
          <p>Use CircleUp lawfully, respect the people you coordinate with, and use features only within your authorized permissions. Read this draft together with our <Link href="/terms">Terms of Service</Link> and <Link href="/privacy-policy">Privacy Policy</Link>. Those documents and this policy are still awaiting approval.</p>
        </UseSection>
        <UseSection id="respect" title="Respect and personal safety">
          <p>People should be able to coordinate without intimidation or unwanted contact. The proposed conduct expectations prohibit:</p>
          <ul className="policy-rights"><li>Harassment, bullying, stalking, threats, coercion and targeted abuse.</li><li>Hateful conduct or discrimination against people based on protected characteristics.</li><li>Encouraging or facilitating violence, exploitation or abuse.</li><li>Retaliating against someone for declining a request, blocking contact, raising a good-faith concern or using a supported appeal.</li></ul>
          <p>Respect refusals, differing views and reasonable boundaries. A disagreement over a task or event is not by itself a policy violation; address ordinary coordination disputes constructively.</p>
        </UseSection>
        <UseSection id="harmful-content" title="Harmful and unlawful content">
          <p>Do not use plans, messages, files or any other CircleUp feature to share, promote, organize or facilitate unlawful or seriously harmful activity. This includes exploitation of children, non-consensual intimate material, human trafficking, credible threats, and material that facilitates serious harm to people.</p>
          <p>Do not use CircleUp to encourage self-harm or dangerous behavior. Seeking help, receiving support and discussing difficult experiences respectfully are distinct from encouraging harm. Context matters when evaluating reported content.</p>
          <p>Do not distribute illegal material or intentionally expose others to harmful content. Where someone may be in immediate danger, contact appropriate local emergency services rather than relying on CircleUp's reporting or email channels.</p>
        </UseSection>
        <UseSection id="honesty" title="Honesty and fraud prevention">
          <p>Use accurate account information and act only with authority to represent a person, business or organization. Do not impersonate someone, create deceptive identities, manipulate participants through misleading claims, or use CircleUp for fraud, extortion, unsolicited bulk promotions or spam.</p>
          <p>Do not request passwords, verification codes, payment credentials or other confidential information from participants. CircleUp is a coordination platform, not a guarantee of the legitimacy of a real-world event, payment request, business offer or third-party arrangement.</p>
        </UseSection>
        <UseSection id="privacy-consent" title="Privacy and consent">
          <p>Respect personal spaces and shared workspace access boundaries. Do not disclose another person's confidential, private or sensitive information without an appropriate lawful reason and authorization. Invite people only for a legitimate purpose and respect their decision not to participate.</p>
          <p>Private conversation requests depend on participant eligibility and affirmative consent. Respect a declined request or block; do not attempt to continue unwanted communication or use another account or workspace to circumvent personal controls.</p>
          <p>Workspace membership and administrative roles do not grant access to participants' private messages. Do not access, copy or disclose information outside the permissions and purpose for which it was provided.</p>
          <Link className="solution-text-link" href="/privacy-control">Explore privacy and control <ArrowRight size={17} aria-hidden="true"/></Link>
        </UseSection>
        <UseSection id="workspace-conduct" title="Workspace responsibilities">
          <p>Workspace owners and admins should use their scoped responsibilities fairly and consistently. Members should respect shared information, team agreements and legitimate management decisions. The following expectations apply without creating new administrative powers.</p>
          <dl className="policy-data-list"><div><dt>Owners and admins</dt><dd>Manage invitations, roles and permitted workspace actions responsibly. Do not misuse authority to punish good-faith reports, gain access to private conversations or disclose information without authorization.</dd></div><div><dt>Members</dt><dd>Participate respectfully, keep shared information in the appropriate workspace, and do not attempt to access resources outside your eligibility.</dd></div><div><dt>All participants</dt><dd>Respect ownership-transfer consent, membership changes, authorized assignment decisions and historical records. Workspace roles never confer internal CircleUp staff access.</dd></div></dl>
        </UseSection>
        <UseSection id="tasks-conduct" title="Plans, tasks and assistance">
          <p>Create and update plans and tasks for legitimate coordination. Do not manipulate progress or task history, claim work you are not eligible to take, misrepresent completed work, or repeatedly request help to pressure someone.</p>
          <p>Assistance depends on explicit helper acceptance and the approved review process. Respect a declined request and do not attempt to override consent, rejection or permissions. Time-based approval is conditional and is not an affirmative decision by a workspace administrator. Collaborators and helpers do not automatically acquire the primary assignee's responsibilities.</p>
          <p>Use archiving, restoration, removal and reassignment controls only within your permitted scope. These actions are not a way to erase evidence or historical records improperly.</p>
        </UseSection>
        <UseSection id="account-security" title="Account and service security">
          <p>Protect your sign-in information and use the service within its intended authorization and capacity controls. The proposed policy prohibits attempts to access another person's account or private content without permission, bypass access restrictions or usage limits, disrupt the service, or distribute malicious or harmful files.</p>
          <p>Do not circumvent safety, scanning or file-access controls. If you believe you discovered a security issue, avoid accessing unrelated data or disrupting the service. Contact the company with a concise description rather than publishing sensitive details. No public bug-bounty or special testing authorization is established by this draft.</p>
        </UseSection>
        <UseSection id="content-rights" title="Content and intellectual property">
          <p>Only provide content you are entitled to use and share. Respect copyright, trademarks, confidentiality, data protection and other applicable rights. Do not misrepresent ownership of another person's work or disclose a private document without authority.</p>
          <p>Attach material only through supported, authorized file features when enabled. Do not intentionally share unsafe files. The handling and licensing of contributed content is addressed separately in the draft Terms of Service and Privacy Policy.</p>
        </UseSection>
        <UseSection id="reporting" title="Reporting concerns">
          <p>Where available, use the supported reporting controls for eligible workspace messages, private messages and task comments. A report should identify the relevant item and explain the concern honestly. Do not submit knowingly false, retaliatory, duplicate abusive or misleading reports.</p>
          <p>Blocking is a separate personal safety control. Use it when you need to limit unwanted private contact. Reporting availability depends on the current item and access eligibility; blocking should not be avoided merely to preserve access to a report mechanism. If the relevant control is unavailable, use the published general support email for guidance. Do not try to regain access by bypassing restrictions.</p>
          <div className="policy-inline-note"><strong>Important:</strong> Email is not an in-app report or emergency service. Do not email credentials, private message histories, unlawful material or unnecessary sensitive information. Describe the concern and provide only minimal appropriate reference information. No response deadline or evidence-intake exception is promised.</div>
          <a className="solution-text-link" href={safetyMail}>Email a safety enquiry <ArrowUpRight size={17} aria-hidden="true"/></a>
        </UseSection>
        <UseSection id="moderation" title="Moderation and enforcement">
          <p>The reviewed moderation design uses supported cases associated with concrete reported items. Authorized reviewers may assess the relevant evidence and use approved actions, such as hiding or restoring eligible reported content, subject to the applicable role, case and authorization rules.</p>
          <p>Reviewers do not gain a general right to browse private conversations or unrelated content. Evidence access is purpose-bound and limited to the case, with review actions and decisions recorded. Workspace managers' moderation authority remains limited to supported reported content in their own workspace; they do not acquire private-message review rights.</p>
          <p>Removing content from ordinary views is not permanent erasure. Evidence retention, lawful holds and disposal require separately approved privacy and operational arrangements.</p>
          <div className="policy-inline-note"><strong>Enforcement boundary:</strong> This draft does not introduce automatic penalties, warnings, strikes, bans, suspension or termination powers. Additional enforcement measures, notices, escalation and any reporting exceptions require explicit product and legal approval before activation.</div>
        </UseSection>
        <UseSection id="appeals" title="Appeals and fair review">
          <p>The approved moderation design supports eligible content authors and original reporters appealing existing supported decisions that affect their own interests. For example, an author may contest removal or hiding of their content; an original reporter may contest a dismissed report or restoration of reported content.</p>
          <p>An appeal must relate to the supported case and does not automatically reverse the original decision. Where an independent authorized reviewer is available, that reviewer should handle the appeal. If no suitable reviewer is available, the case should remain pending or be escalated rather than presented as independently decided.</p>
          <p>Protect both parties' privacy during the process. Relevant evidence and appeal status are limited to necessary information; reporter identity and unrelated personal information should not be disclosed to the other party. No appeal deadline or guaranteed outcome is established in this draft. Applicable legal remedies remain available.</p>
        </UseSection>
        <UseSection id="updates" title="Policy changes and contact">
          <p>The final policy will have an approved effective date and clear change-notice process. If you have a question about expected conduct, an unavailable reporting control or a potential violation, contact SmartNOVA Vertex Technologies Limited at the published support address:</p>
          <div className="policy-contact-card"><span className="policy-contact-icon"><Mail size={24} aria-hidden="true"/></span><div><strong>Safety and acceptable-use enquiries</strong><a href={safetyMail}>{email}</a></div><a className="button button-primary" href={safetyMail}>Open email app <ArrowUpRight size={17} aria-hidden="true"/></a></div>
          <p>Nothing in this proposed policy is intended to prevent lawful complaints, exercise of applicable consumer or privacy rights, or good-faith participation in authorized reporting and appeal processes.</p>
          <Link className="solution-text-link" href="/contact">Visit Contact Us <ArrowRight size={17} aria-hidden="true"/></Link>
        </UseSection>
        <a className="policy-back-top" href="#policy-title">Back to top <ArrowDown size={17} aria-hidden="true"/></a>
      </article>
    </div>
  </main>;
}
