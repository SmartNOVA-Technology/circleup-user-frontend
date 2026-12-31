import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Info, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import './privacy-policy.css';

const title = 'Privacy Policy';
const description = 'Read the draft CircleUp Privacy Policy, including what personal information is handled, the purposes of processing, access boundaries, retention, data protection rights and privacy contact information.';
export const metadata: Metadata = {
  title, description,
  robots: { index: false, follow: false },
  openGraph: { type: 'website', title, description, siteName: 'CircleUp', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: 'People coming together to coordinate plans' }] },
  twitter: { card: 'summary', title, description, images: ['/opengraph-image.jpg'] },
};

const sections = [
  ['scope', 'Who we are and scope'],
  ['information', 'Information we handle'],
  ['purposes', 'Purposes and lawful bases'],
  ['sharing', 'Who may receive information'],
  ['storage', 'Browser storage and cookies'],
  ['retention', 'Retention and deletion'],
  ['security', 'Security and access'],
  ['transfers', 'International transfers'],
  ['rights', 'Your privacy rights'],
  ['children', 'Children’s privacy'],
  ['automated', 'Automated decisions'],
  ['changes', 'Changes to this policy'],
  ['contact-privacy', 'Contact and complaints'],
] as const;

const email = 'smartnovavertextechnologies@gmail.com';
const privacyMail = `mailto:${email}?subject=${encodeURIComponent('CircleUp — Privacy enquiry or data rights request')}`;

function PolicySection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const index = sections.findIndex(section => section[0] === id) + 1;
  return <section className="policy-section" id={id} aria-labelledby={id+'-title'}>
    <h2 id={id+'-title'}><span className="policy-section-number">{String(index).padStart(2,'0')}</span>{title}</h2>
    {children}
  </section>;
}

export default function PrivacyPolicyPage() {
  return <main className="policy-page" id="main-content" tabIndex={-1}>
    <section className="policy-hero-band" aria-labelledby="policy-title">
      <div className="public-shell policy-hero">
        <nav className="solution-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy Policy</span></nav>
        <div className="policy-hero-grid">
          <div><p className="policy-label"><ShieldCheck size={20} aria-hidden="true"/> Privacy &amp; legal</p>
            <h1 id="policy-title">Privacy <span>Policy.</span></h1>
            <p className="policy-lead">Understanding your information, how CircleUp is designed to handle it, and the choices and rights available to you.</p>
            <div className="policy-meta"><FileText size={18} aria-hidden="true"/><span>Draft for review · Not yet in effect</span></div>
          </div>
          <aside className="policy-hero-contact" aria-labelledby="policy-contact-heading">
            <span className="policy-contact-icon"><Mail size={25} aria-hidden="true"/></span>
            <h2 id="policy-contact-heading">Privacy questions?</h2>
            <p>Reach the company behind CircleUp directly with privacy enquiries or requests about your data.</p>
            <a className="solution-text-link" href={privacyMail}>Contact us about privacy <ArrowUpRight size={18} aria-hidden="true"/></a>
            <Link className="policy-hero-resource" href="/privacy-control">Explore product privacy controls <ArrowRight size={16} aria-hidden="true"/></Link>
          </aside>
        </div>
      </div>
    </section>
    <div className="public-shell policy-document">
      <aside className="policy-sidebar">
        <nav aria-label="Privacy policy contents">
          <h2>On this page</h2>
          <ol>{sections.map(([id,label],index)=><li key={id}><a href={'#'+id}><span>{String(index+1).padStart(2,'0')}</span>{label}</a></li>)}</ol>
        </nav>
        <Link href="/privacy-control" className="policy-side-note"><LockKeyhole size={20} aria-hidden="true"/><span><strong>Privacy and control</strong><small>See how your workspace boundaries and permissions work.</small></span><ArrowRight size={16} aria-hidden="true"/></Link>
      </aside>
      <article className="policy-body" aria-label="Draft CircleUp Privacy Policy">
        <div className="policy-draft-note"><Info size={22} aria-hidden="true"/><div><strong>About this draft</strong><p>This notice describes the reviewed product design and proposed processing purposes. It is not an effective privacy notice. Before launch, the company must approve the lawful bases, retention periods, provider and transfer arrangements, age eligibility, contact details and rights-handling process. Features not activated are described as conditional.</p></div></div>
        <PolicySection id="scope" title="Who we are and scope">
          <p>CircleUp is a coordination platform developed by <strong>SmartNOVA Vertex Technologies Limited</strong> (the company). The company is the proposed controller for data it determines how and why to process for CircleUp, including the public website, customer accounts and service operations. For information contributed through a group or business workspace, the relevant organization may also have separate responsibilities for its own processing. Those roles must be confirmed for applicable services.</p>
          <p>This notice is intended to cover the public website and, when available, CircleUp's web and mobile services. The company's general support contact is <a href={privacyMail}>{email}</a>. Its formal business address and any designated privacy representative are pending confirmation.</p>
        </PolicySection>
        <PolicySection id="information" title="Information we handle">
          <p>The reviewed product design includes the following categories. The data associated with you depends on the features you use and their availability.</p>
          <dl className="policy-data-list">
            <div><dt>Account and profile</dt><dd>Email address, display name, optional name, language and time zone, account status, verification records and credential hashes.</dd></div>
            <div><dt>Workspaces and coordination</dt><dd>Workspace names, membership and roles, email invitations, plans, tasks, deadlines, assignments, assistance, progress and related history. Other people may provide information about you when inviting you or collaborating with you.</dd></div>
            <div><dt>Communications and content</dt><dd>Workspace messages, eligible private conversations, comments, reactions and reports. When file features are approved and enabled, uploaded attachments and associated file and scan metadata may be processed.</dd></div>
            <div><dt>Security and service activity</dt><dd>Session and authentication records, account and activity timestamps, moderation case and appeal records, notification preferences, and scoped operational or audit events.</dd></div>
            <div><dt>Public website and enquiries</dt><dd>Your browser's appearance preference, and information you choose to include in an email to the company. Hosting-related records require confirmation before the notice becomes effective.</dd></div>
          </dl>
          <p>Shared content may contain information about other individuals. Only include personal information you have a legitimate reason and authority to share; avoid unnecessary sensitive information.</p>
        </PolicySection>
        <PolicySection id="purposes" title="Purposes and lawful bases">
          <p>CircleUp is designed to support the purposes below. Under applicable data protection law, each processing activity must have an appropriate lawful basis. The following mapping is proposed for review and does not represent a completed legal assessment.</p>
          <dl className="policy-data-list policy-purpose-list">
            <div><dt>Provide and administer the service</dt><dd>Manage accounts, workspaces, collaboration, communications and requested features. <strong>Proposed basis:</strong> performance of a contract or requested pre-contractual steps where applicable.</dd></div>
            <div><dt>Protect accounts, people and the service</dt><dd>Verify identity, manage sessions, prevent misuse and review eligible reports or disputes. <strong>Proposed basis:</strong> legitimate interests subject to balancing, and applicable legal obligations where required.</dd></div>
            <div><dt>Respond to enquiries and rights requests</dt><dd>Handle support, complaints and applicable data rights. <strong>Proposed basis:</strong> service-related necessity, legitimate interests or legal obligations as relevant.</dd></div>
            <div><dt>Optional processing</dt><dd>Where a future activity requires consent, it must be requested separately and can be withdrawn. This notice is not a request for consent.</dd></div>
          </dl>
          <p>Account access and core collaboration require certain identifying and service information. Optional fields are not required simply to accept this draft policy. Any processing of sensitive personal data requires separate justification and safeguards.</p>
        </PolicySection>
        <PolicySection id="sharing" title="Who may receive information">
          <p>Personal spaces and shared workspaces have distinct access boundaries. Shared information may be available to eligible workspace members according to their roles and the particular feature. Private conversation content is ordinarily limited to eligible participants; a workspace role alone does not grant access to it.</p>
          <p>Authorized personnel may handle information for defined support, security, legal or report-review purposes. The moderation design provides case-specific review of reported material, not unrestricted access to private inboxes.</p>
          <p>To operate an enabled service, approved providers may process information for hosting, email delivery, storage, file safety or other specified functions. Specific providers, disclosures and any contract or transfer safeguards have not yet been confirmed for launch. Information may also be disclosed where legally required or where necessary and lawful to protect rights or safety.</p>
        </PolicySection>
        <PolicySection id="storage" title="Browser storage and cookies">
          <p>The implemented public website stores your explicit light or dark appearance preference in your browser's local storage under the key <code>circleup-theme</code>. Otherwise it follows your device preference. This setting remains until you clear it or change modes.</p>
          <p>No advertising or analytics integration is present in the reviewed public frontend. Browser or hosting technologies outside that code, and future authenticated session storage or optional analytics, must be inventoried before release. Any required consent control and additional storage disclosures must be provided before the relevant processing starts.</p>
        </PolicySection>
        <PolicySection id="retention" title="Retention and deletion">
          <p>Information retention is intended to be limited to what is necessary for the relevant purpose, taking account of account and workspace activity, shared work history, security, dispute resolution and applicable legal requirements.</p>
          <p>Archiving, soft deletion and removing a message are different from permanent personal-data erasure. Shared and completed history may need to remain accessible to authorized participants. A lawful hold or other applicable obligation can affect deletion. Ending a session, leaving a workspace or requesting account removal does not automatically erase every record or backup.</p>
          <div className="policy-inline-note"><strong>Retention schedule pending.</strong> Specific retention periods for accounts, activity, reports, email, files, operational records and backups, as well as permanent erasure and exception procedures, must be approved before launch. No fixed deletion deadline is represented here.</div>
        </PolicySection>
        <PolicySection id="security" title="Security and access">
          <p>The reviewed backend design includes restricted account credentials, email verification, session revocation, workspace membership and role checks, private conversation consent controls, and limited report-related moderation access. File storage and scanning, where enabled, require additional provider and release safeguards.</p>
          <p>Security depends on the complete deployed service and its operational controls. No system can guarantee absolute security. Protect your credentials, and do not email passwords, verification codes or sensitive information to support.</p>
          <Link className="solution-text-link" href="/privacy-control">Learn about product privacy controls <ArrowRight size={17} aria-hidden="true"/></Link>
        </PolicySection>
        <PolicySection id="transfers" title="International transfers">
          <p>Hosting, storage or communication providers could process information outside Nigeria when approved and used. Actual processing locations, recipient countries and the appropriate transfer grounds or safeguards must be established and disclosed before the relevant international transfer is enabled. This draft does not assert a confirmed data-hosting location.</p>
        </PolicySection>
        <PolicySection id="rights" title="Your privacy rights">
          <p>Depending on applicable law and circumstances, including the Nigeria Data Protection Act 2023, individuals may have rights to:</p>
          <ul className="policy-rights"><li>Know whether their personal data is handled and request access to it.</li><li>Request correction of inaccurate or incomplete information, erasure where applicable, or restrictions on processing.</li><li>Object to processing, including direct marketing if it is ever introduced.</li><li>Withdraw consent where processing relies on it, without affecting earlier lawful processing.</li><li>Request data portability where the legal conditions apply.</li><li>Challenge certain solely automated decisions with significant effects, and complain to the relevant regulator.</li></ul>
          <p>You may use the published email address to raise a privacy enquiry or request. Identity and authority may need to be verified proportionately before information is disclosed or changed. The formal intake and fulfilment process, including proof, legal exceptions and response procedures, is not yet activated in the product. The draft does not remove or restrict statutory rights.</p>
          <a className="solution-text-link" href={privacyMail}>Email a privacy enquiry <ArrowUpRight size={17} aria-hidden="true"/></a>
        </PolicySection>
        <PolicySection id="children" title="Children’s privacy">
          <p>CircleUp's approved age eligibility, parental or guardian authorization requirements and handling procedures for children's personal data are pending. They must be settled before offering the service to children or knowingly processing their information. Contact the company if you have a concern about a child's data.</p>
        </PolicySection>
        <PolicySection id="automated" title="Automated decisions">
          <p>Some coordination and safety processes use rules, such as eligible time-based assistance decisions, notification handling and access checks. These are not a claim that the service performs automated profiling or decisions with legal or similarly significant effects. Any such processing, its impact, safeguards and applicable challenge rights require confirmation and appropriate notice before release.</p>
        </PolicySection>
        <PolicySection id="changes" title="Changes to this policy">
          <p>The policy will be finalized and assigned an effective date before launch. Read our <Link href="/terms">draft Terms of Service</Link> for the proposed conditions of use and our <Link href="/acceptable-use">draft Acceptable Use Policy</Link> for conduct and safety expectations. Material changes to an effective notice will be communicated through appropriate channels, and a separate consent request will be used when legally required.</p>
        </PolicySection>
        <PolicySection id="contact-privacy" title="Contact and complaints">
          <p>For privacy questions, concerns or requests about your personal information, contact SmartNOVA Vertex Technologies Limited:</p>
          <div className="policy-contact-card"><span className="policy-contact-icon"><Mail size={24} aria-hidden="true"/></span><div><strong>Privacy enquiries</strong><a href={privacyMail}>{email}</a></div><a className="button button-primary" href={privacyMail}>Open email app <ArrowUpRight size={17} aria-hidden="true"/></a></div>
          <p>You also have the right to lodge a complaint with the relevant data protection authority. In Nigeria, this is the <a href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission (opens in a new tab)</a>.</p>
          <Link className="solution-text-link" href="/contact">Visit Contact Us <ArrowRight size={17} aria-hidden="true"/></Link>
        </PolicySection>
        <a className="policy-back-top" href="#policy-title">Back to top <ArrowDown size={17} aria-hidden="true"/></a>
      </article>
    </div>
  </main>;
}
