export const faqCategories = [
  { id: 'getting-started', label: 'Getting started', description: 'Accounts, availability and the basics' },
  { id: 'workspaces', label: 'Workspaces & members', description: 'Your circles, invitations and roles' },
  { id: 'plans', label: 'Plans & tasks', description: 'Responsibilities, deadlines and progress' },
  { id: 'collaboration', label: 'Collaboration & help', description: 'Volunteering, assistance and shared work' },
  { id: 'communication', label: 'Communication', description: 'Discussions, private messages and notifications' },
  { id: 'privacy', label: 'Privacy & account', description: 'Access boundaries and account controls' },
] as const;

export type FaqCategory = typeof faqCategories[number]['id'];
export type Faq = { id: string; category: FaqCategory; question: string; answer: string; terms?: string };

export const faqs: readonly Faq[] = [
  { id: 'what-is-circleup', category: 'getting-started', question: 'What is CircleUp?', answer: 'CircleUp is a coordination platform that brings people, plans, responsibilities and conversations together. Use a personal workspace for your own goals, a group workspace for shared activities, or a business workspace for team projects.' },
  { id: 'account-creation', category: 'getting-started', question: 'How do I get started with CircleUp?', answer: 'The account journey starts with registration and email verification. Once your account is activated, your personal workspace is provisioned. You can then organize your own plans or create or join a shared space.', terms: 'sign up signup register login' },
  { id: 'use-alone', category: 'getting-started', question: 'Can I use CircleUp on my own?', answer: 'Yes. Your private personal workspace is designed for individual goals, routines, learning and everyday responsibilities. You do not need to join a group or business team.' },
  { id: 'mobile', category: 'getting-started', question: 'Can I use CircleUp on my phone?', answer: 'CircleUp is being built for responsive web, iOS and Android. Native mobile apps will be offered after their platform validation and release requirements are complete.', terms: 'mobile app iphone android device' },
  { id: 'workspace-types', category: 'workspaces', question: 'What is the difference between Personal, Group and Business?', answer: 'Personal is your private workspace. Group brings friends, families and communities together for shared activities. Business is designed for teams coordinating projects and operations. Shared workspaces have their own membership and roles.' },
  { id: 'multiple-workspaces', category: 'workspaces', question: 'Can I belong to more than one workspace?', answer: 'Yes. You can maintain your personal workspace and participate in multiple shared workspaces. Access to each workspace depends on its own membership and permissions.' },
  { id: 'invitations', category: 'workspaces', question: 'How do I invite someone to a shared workspace?', answer: 'A workspace owner or admin can send an email invitation. A verified active customer with the matching email can accept a valid invitation and join the workspace as a member.', terms: 'join invite invitation expired email' },
  { id: 'roles', category: 'workspaces', question: 'What are the workspace roles?', answer: 'Shared workspaces have owner, admin and member roles. The creator becomes the owner. Owners and admins have defined management permissions, while members participate within their allowed actions. Only an owner can change eligible member roles.' },
  { id: 'plan-task', category: 'plans', question: 'What is the difference between a plan and a task?', answer: 'A plan organizes a goal, project or activity. Tasks are the individual responsibilities within that plan. You can give tasks descriptions, due dates and a status to help track the work.' },
  { id: 'assignment', category: 'plans', question: 'Who can assign or reassign a task?', answer: 'A task has at most one primary assignee. For an eligible initial assignment, the task creator, owner or admin can assign it. Reassignment is restricted to workspace owners and admins. Eligible collaborators may support the task.', terms: 'delegate transfer task owner' },
  { id: 'deadline', category: 'plans', question: 'Can I set deadlines and track progress?', answer: 'Yes. Plans and tasks can have due dates, and task status and plan progress help you understand what has been completed and what remains. Status updates are governed by the task and workspace permissions.', terms: 'due date completed status' },
  { id: 'restore', category: 'plans', question: 'Can I restore a deleted plan or task?', answer: 'Plans and tasks use lifecycle controls rather than immediate permanent erasure. Eligible creators, owners or admins can restore an applicable plan or task when the parent workspace and plan meet the required conditions.', terms: 'archive undo recover' },
  { id: 'claim', category: 'collaboration', question: 'Can I volunteer to take a task?', answer: 'Eligible active members can claim a task that has never been assigned. Only one member wins the claim. Previously assigned tasks follow separate reassignment rules.', terms: 'volunteer claiming unassigned' },
  { id: 'help', category: 'collaboration', question: 'How do I ask another member for help?', answer: 'The primary assignee can request assistance from a different eligible member. The intended helper must accept before the request proceeds through the applicable review process.' },
  { id: 'helper', category: 'collaboration', question: 'Does a helper become the primary assignee?', answer: 'No. Approved assistance adds support through the supported collaboration process without automatically transferring the primary assignment. Reassignment is a separate authorized action.' },
  { id: 'review', category: 'collaboration', question: 'Who reviews an assistance request?', answer: 'When review is required, the task creator, workspace owner or admin can approve or reject a pending request after the intended helper has accepted. Eligibility and the current task and workspace state still apply.', terms: 'approval consent reject decline' },
  { id: 'workspace-chat', category: 'communication', question: 'Can we discuss plans inside a workspace?', answer: 'Group and business workspaces support shared chat, with history visibility and participation governed by membership and workspace state. Task comments keep relevant discussions close to the work, with writing permissions tied to the task.' },
  { id: 'private-messages', category: 'communication', question: 'Can I message someone privately?', answer: 'Private conversations require an accepted consent request between eligible customers. Message content is available to entitled participants; sharing a workspace does not automatically grant private messaging access.', terms: 'dm direct chat consent' },
  { id: 'notification', category: 'communication', question: 'Can I manage my notifications?', answer: 'CircleUp supports recipient-owned notifications, read states and notification preferences. Some mandatory categories cannot be disabled.', terms: 'alerts unread preferences' },
  { id: 'message-control', category: 'communication', question: 'Can I edit or remove a message I sent?', answer: 'Eligible senders can edit their own visible active text messages within the permitted edit window, or remove their own messages where the applicable conversation rules allow. Removal uses a message tombstone rather than immediate permanent erasure.' },
  { id: 'personal-privacy', category: 'privacy', question: 'Can my team see my personal workspace?', answer: 'No. Joining a shared workspace does not grant members access to your personal workspace. Each workspace has its own membership and access boundaries.', terms: 'private personal plans security access' },
  { id: 'private-access', category: 'privacy', question: 'Can workspace admins read my private conversations?', answer: 'Workspace roles do not grant private conversation access. Ordinary private message access is restricted to entitled participants under accepted consent and eligibility rules. A separate case-specific review may apply to reported content.' },
  { id: 'reset-password', category: 'privacy', question: 'What if I forget my password?', answer: 'The account recovery flow supports requesting a password reset and completing it using the applicable email verification process. Account recovery is separate from workspace membership.', terms: 'forgot reset password login recovery' },
  { id: 'ownership', category: 'privacy', question: 'Can I transfer ownership of a shared workspace?', answer: 'The workspace owner can initiate a transfer to an eligible member. The designated recipient must explicitly accept a valid transfer before ownership changes.', terms: 'transfer owner admin' },
];

export type FaqFilter = FaqCategory | 'all';
const tokenize = (value: string) => value.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean);
export function findFaqs(query: string, category: FaqFilter = 'all'): readonly Faq[] {
  const tokens = tokenize(query);
  return faqs.filter(item => {
    if (category !== 'all' && item.category !== category) return false;
    const haystack = tokenize([item.question, item.answer, item.terms ?? '', faqCategories.find(c => c.id === item.category)?.label].join(' ')).join(' ');
    return tokens.every(term => haystack.includes(term) || (term.length > 4 && term.endsWith('s') && !term.endsWith('ss') && haystack.includes(term.slice(0, -1))));
  });
}
