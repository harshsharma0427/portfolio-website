export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'layout'
    | 'kanban'
    | 'list'
    | 'file-text'
    | 'calendar'
    | 'users'
    | 'bar-chart'
    | 'message-square';
}

export interface GoalItem {
  title: string;
  description: string;
  icon: 'compass' | 'layers' | 'activity' | 'navigation' | 'zap' | 'smile';
}

export interface ResearchTopic {
  title: string;
  description: string;
}

export interface ObservationItem {
  title: string;
  detail: string;
}

export interface CompetitorCell {
  label: string;
  detail: string;
  level: 1 | 2 | 3; // 1 = Basic/Limited, 2 = Good/Partial, 3 = Strong/Primary
}

export interface CompetitorRow {
  feature: string;
  hint: string;
  teal: CompetitorCell;
  huntr: CompetitorCell;
  simplify: CompetitorCell;
}

export interface PainPointItem {
  number: string;
  title: string;
  description: string;
}

export interface OpportunityItem {
  problem: string;
  solution: string;
  status: 'Exists' | 'Proposed Improvement';
}

export interface IAItem {
  name: string;
  children: string[];
}

export interface FlowStep {
  id: string;
  step: string;
  label: string;
  sublabel: string;
  status: 'Current' | 'Proposed';
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  lightText?: boolean;
}

export interface ImprovementItem {
  area: string;
  current: string;
  proposed: string;
}

export interface FutureItem {
  title: string;
  description: string;
}

export interface TOCItem {
  id: string;
  number: string;
  label: string;
  icon:
    | 'sparkles'
    | 'layers'
    | 'alert'
    | 'target'
    | 'book'
    | 'eye'
    | 'table'
    | 'zap-off'
    | 'lightbulb'
    | 'check-square'
    | 'git-branch'
    | 'workflow'
    | 'palette'
    | 'monitor'
    | 'sliders'
    | 'compass'
    | 'flag';
}

export const CAREERFLOW_URL = 'https://careerflow-ivory.vercel.app/';

export const TOC_SECTIONS: TOCItem[] = [
  { id: 'overview', number: '01', label: 'Project Overview', icon: 'sparkles' },
  { id: 'background', number: '02', label: 'Product Background', icon: 'layers' },
  { id: 'problem', number: '03', label: 'Problem Statement', icon: 'alert' },
  { id: 'goals', number: '04', label: 'Project Goals', icon: 'target' },
  { id: 'research', number: '05', label: 'Secondary Research', icon: 'book' },
  { id: 'observations', number: '06', label: 'Research Observations', icon: 'eye' },
  { id: 'competitive', number: '07', label: 'Competitive Analysis', icon: 'table' },
  { id: 'pain-points', number: '08', label: 'Key Pain Points', icon: 'zap-off' },
  { id: 'opportunities', number: '09', label: 'UX Opportunities', icon: 'lightbulb' },
  { id: 'requirements', number: '10', label: 'User Requirements', icon: 'check-square' },
  { id: 'architecture', number: '11', label: 'Information Architecture', icon: 'git-branch' },
  { id: 'user-flow', number: '12', label: 'User Flow', icon: 'workflow' },
  { id: 'design-system', number: '13', label: 'Design System', icon: 'palette' },
  { id: 'ui-design', number: '14', label: 'UI Design', icon: 'monitor' },
  { id: 'improvements', number: '15', label: 'Key UX Improvements', icon: 'sliders' },
  { id: 'future', number: '16', label: 'Limitations & Future', icon: 'compass' },
  { id: 'conclusion', number: '17', label: 'Conclusion', icon: 'flag' },
];

export const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'competitive', label: 'Research' },
  { id: 'user-flow', label: 'User Flow' },
  { id: 'ui-design', label: 'UI Design' },
  { id: 'conclusion', label: 'Summary' },
];

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Central overview of active applications, progress metrics, and upcoming actions.',
    icon: 'layout',
  },
  {
    id: 'pipeline',
    title: 'Job Pipeline',
    description: 'Visual board organizing roles across 11 stages from Wishlist to Offer and Closed.',
    icon: 'kanban',
  },
  {
    id: 'applications',
    title: 'Applications',
    description: 'Structured database to add, edit, attach resumes or job descriptions, and export CSV.',
    icon: 'list',
  },
  {
    id: 'resumes',
    title: 'Resume & ATS AI',
    description: 'Manage resume versions, check keyword gaps against job descriptions, and review ATS fit.',
    icon: 'file-text',
  },
  {
    id: 'interviews',
    title: 'Interviews & Prep',
    description: 'Track scheduled rounds, preparation checklists, and interview notes in one hub.',
    icon: 'calendar',
  },
  {
    id: 'crm',
    title: 'Recruiter CRM',
    description: 'Keep recruiter names, notes, follow-up dates, and outreach history linked to roles.',
    icon: 'users',
  },
  {
    id: 'analytics',
    title: 'Source Analytics',
    description: 'Compare which job portals and referral sources lead to callbacks and interviews.',
    icon: 'bar-chart',
  },
  {
    id: 'coach',
    title: 'AI Career Coach',
    description: 'Guided chat workspace for follow-up ideas, negotiation help, and job search advice.',
    icon: 'message-square',
  },
];

export const PROJECT_GOALS: GoalItem[] = [
  {
    title: 'Easier tracking',
    description: 'Make adding and checking job applications simple from day one.',
    icon: 'compass',
  },
  {
    title: 'One central place',
    description: 'Keep resumes, recruiter notes, and interview dates together.',
    icon: 'layers',
  },
  {
    title: 'Clear progress',
    description: 'Help job seekers quickly see where each application stands.',
    icon: 'activity',
  },
  {
    title: 'Better navigation',
    description: 'Organize sections clearly so switching tasks feels effortless.',
    icon: 'navigation',
  },
  {
    title: 'Less manual work',
    description: 'Cut down repeated copying, pasting, and spreadsheet updates.',
    icon: 'zap',
  },
  {
    title: 'Simple experience',
    description: 'Keep screens clean, readable, and calm during a stressful search.',
    icon: 'smile',
  },
];

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    title: 'Job application tracking',
    description: 'Reviewed how people track roles using spreadsheets, notes, and Kanban boards.',
  },
  {
    title: 'Resume management',
    description: 'Looked at how candidates keep multiple role-specific resume versions organized.',
  },
  {
    title: 'Interview preparation',
    description: 'Studied common workflows for scheduling rounds, storing questions, and taking notes.',
  },
  {
    title: 'Recruiter communication',
    description: 'Checked how contacts, follow-ups, and outreach history are managed over time.',
  },
  {
    title: 'Job search tools',
    description: 'Compared existing platforms to understand standard features and user expectations.',
  },
];

export const GENERAL_OBSERVATIONS: ObservationItem[] = [
  {
    title: 'Information lives everywhere',
    detail: 'Most people split job tracking across job boards, spreadsheets, email threads, and folders.',
  },
  {
    title: 'Status updates get forgotten',
    detail: 'After applying to many roles, it becomes hard to remember which companies responded.',
  },
  {
    title: 'Multiple resumes create confusion',
    detail: 'Candidates often lose track of which resume version was sent to a specific company.',
  },
  {
    title: 'Follow-ups need reminders',
    detail: 'Interview dates and recruiter replies are easy to miss without one focused schedule view.',
  },
  {
    title: 'Progress is hard to see',
    detail: 'Raw lists rarely show which job sources or stages are actually working.',
  },
];

export const PRODUCT_OBSERVATIONS: ObservationItem[] = [
  {
    title: 'Strong feature coverage',
    detail: 'CareerFlow already brings eight core job search workflows under a single sidebar.',
  },
  {
    title: 'Manual entry is the main flow',
    detail: 'Adding a new job relies on filling out a structured form inside the Applications section.',
  },
  {
    title: 'Detailed 11-stage pipeline',
    detail: 'The board covers Wishlist through Offer and Closed, giving clarity but requiring horizontal scroll.',
  },
  {
    title: 'Cross-section links can grow',
    detail: 'Connecting recruiter details, resumes, and interview notes directly inside each job view could reduce clicks.',
  },
  {
    title: 'Consistent light SaaS feel',
    detail: 'The live product uses a calm light canvas with a dark navy sidebar and violet primary actions.',
  },
];

export const COMPETITORS = [
  {
    name: 'Teal',
    initials: 'TE',
    accent: '#0D9488',
    tagline: 'Resume & list tracker',
    focus: 'Spreadsheet-style tracker paired with deep resume tailoring and keyword matching.',
    strength: 'Multi-version resume builder and unlimited free tracking tier.',
  },
  {
    name: 'Huntr',
    initials: 'HU',
    accent: '#7C3AED',
    tagline: 'Visual Kanban board',
    focus: 'Visual Kanban board for managing job stages, tasks, notes, and contacts.',
    strength: 'Intuitive drag-and-drop columns with built-in task reminders.',
  },
  {
    name: 'Simplify',
    initials: 'SI',
    accent: '#2563EB',
    tagline: 'Autofill speed tool',
    focus: 'Browser extension built for fast autofill across company application portals.',
    strength: 'Cuts out repetitive typing during high-volume applications.',
  },
];

export const COMPETITOR_MATRIX: CompetitorRow[] = [
  {
    feature: 'Primary tracker view',
    hint: 'Main workspace layout',
    teal: { label: 'List / Grid', detail: 'Spreadsheet-style table', level: 2 },
    huntr: { label: 'Kanban Board', detail: 'Drag-and-drop stages', level: 3 },
    simplify: { label: 'Auto List', detail: 'Auto-logged tracker', level: 2 },
  },
  {
    feature: 'Browser extension',
    hint: 'Saving & form fill',
    teal: { label: 'Job Clipper', detail: 'Saves roles & descriptions', level: 2 },
    huntr: { label: 'Clipper + Fill', detail: 'Saves & assists forms', level: 2 },
    simplify: { label: 'Full Autofill', detail: 'Fast ATS form filling', level: 3 },
  },
  {
    feature: 'Resume tailoring',
    hint: 'ATS & keyword match',
    teal: { label: 'Deep Match', detail: 'Multi-version + keywords', level: 3 },
    huntr: { label: 'Paid Add-on', detail: 'AI tailoring on Pro', level: 2 },
    simplify: { label: 'Paid Add-on', detail: 'AI tailoring on Pro', level: 2 },
  },
  {
    feature: 'Contacts & tasks',
    hint: 'Follow-ups & notes',
    teal: { label: 'Templates', detail: 'Contacts & email scripts', level: 2 },
    huntr: { label: 'Full Tracker', detail: 'Notes, contacts & tasks', level: 3 },
    simplify: { label: 'Basic', detail: 'Saved roles & status', level: 1 },
  },
  {
    feature: 'Free tier limit',
    hint: 'Starting capacity',
    teal: { label: 'Unlimited', detail: 'Jobs & base resumes', level: 3 },
    huntr: { label: '100 Jobs', detail: 'Cap before Pro upgrade', level: 1 },
    simplify: { label: 'Unlimited', detail: 'Basic autofill & tracker', level: 3 },
  },
];

export const PAIN_POINTS: PainPointItem[] = [
  {
    number: '01',
    title: 'Details spread across tools',
    description: 'Job links, notes, emails, and resumes sit in separate apps, making context hard to find.',
  },
  {
    number: '02',
    title: 'Manual entry takes time',
    description: 'Typing company names, roles, and descriptions one by one slows down active applications.',
  },
  {
    number: '03',
    title: 'Confusing stage tracking',
    description: 'Without clear visual columns, it is easy to lose track of where each role stands.',
  },
  {
    number: '04',
    title: 'Resume & recruiter clutter',
    description: 'Matching the right resume version and recruiter contact to an application takes extra effort.',
  },
  {
    number: '05',
    title: 'Easy-to-miss dates',
    description: 'Interview rounds and follow-up timings require clear visibility so nothing slips through.',
  },
];

export const UX_OPPORTUNITIES: OpportunityItem[] = [
  {
    problem: 'Manual form entry slows down saving new jobs.',
    solution: 'Add a quick-entry modal or browser extension to save roles in seconds.',
    status: 'Proposed Improvement',
  },
  {
    problem: 'Switching between list and board views takes effort.',
    solution: 'Visual Job Pipeline with clear stages from Wishlist through Final Round.',
    status: 'Exists',
  },
  {
    problem: 'Resume versions and recruiter notes feel separated.',
    solution: 'Keep attached resumes, recruiter emails, and notes visible inside one unified job detail drawer.',
    status: 'Proposed Improvement',
  },
  {
    problem: 'Upcoming interviews and follow-ups need stronger visibility.',
    solution: 'Surface time-sensitive follow-up reminders directly at the top of the Dashboard.',
    status: 'Proposed Improvement',
  },
  {
    problem: 'Hard to tell which job boards bring real replies.',
    solution: 'Dedicated Source Analytics section comparing pipeline distribution and job sources.',
    status: 'Exists',
  },
];

export const FUNCTIONAL_NEEDS = [
  'Add, edit, and organize job applications',
  'Update application status across stages',
  'Store and link different resume versions',
  'Track interview dates, rounds, and notes',
  'Save recruiter contact details and outreach',
  'View overall search progress and analytics',
];

export const EXPERIENCE_NEEDS = [
  'Simple and predictable sidebar navigation',
  'Clear labels without clutter or jargon',
  'Easy-to-read cards, tables, and spacing',
  'Consistent colors, icons, and button styles',
  'Fewer repetitive manual steps when updating roles',
  'Works smoothly on desktop, tablet, and mobile',
];

export const IA_SECTIONS: IAItem[] = [
  {
    name: 'Dashboard',
    children: ['Active Pipeline Summary', 'Career Goal Trackers', 'Upcoming Interviews'],
  },
  {
    name: 'Job Pipeline',
    children: ['11 Kanban Columns', 'Tag Filters', 'Next-Stage Controls'],
  },
  {
    name: 'Applications',
    children: ['Applications Database', 'Stage & Source Filters', 'Add Job / Export CSV'],
  },
  {
    name: 'Resume & ATS AI',
    children: ['ATS Compatibility Scan', 'Keyword Gap Hints', 'Resume Versions'],
  },
  {
    name: 'Interviews & Prep',
    children: ['Scheduled Rounds', 'Preparation Checklist', 'Notes & Questions'],
  },
  {
    name: 'Recruiter CRM',
    children: ['Recruiter Directory', 'Communication History', 'Follow-Up Drafts'],
  },
  {
    name: 'Source Analytics',
    children: ['Responses by Source', 'Search Funnel Share', 'Weekly Velocity'],
  },
  {
    name: 'AI Career Coach',
    children: ['Quick Prompts', 'Document Advisor', 'Career Guidance Chat'],
  },
];

export const PIPELINE_STAGES = [
  'Wishlist',
  'Saved Jobs',
  'Applied',
  'Recruiter Review',
  'Screening Call',
  'Assessment / Challenge',
  'Interview Round 1',
  'Interview Round 2',
  'Final Round',
  'Offer Received',
  'Rejected / Closed',
];

export const FLOW_ROW_1: FlowStep[] = [
  { id: 'start', step: '01', label: 'Start Search', sublabel: 'Found a role to apply for', status: 'Current' },
  { id: 'open', step: '02', label: 'Open CareerFlow', sublabel: 'Land on the Dashboard', status: 'Current' },
  { id: 'apps', step: '03', label: 'Applications', sublabel: 'Open the job database', status: 'Current' },
  { id: 'add', step: '04', label: 'Click Add Job', sublabel: 'Launch entry form', status: 'Current' },
];

export const FLOW_ROW_2: FlowStep[] = [
  { id: 'details', step: '05', label: 'Fill Details', sublabel: 'Company, role & resume', status: 'Current' },
  { id: 'save', step: '06', label: 'Save Record', sublabel: 'Stored in Applications', status: 'Current' },
  { id: 'pipeline', step: '07', label: 'View in Pipeline', sublabel: 'Appears in stage column', status: 'Current' },
  { id: 'update', step: '08', label: 'Update Stage', sublabel: 'Move forward as you hear back', status: 'Current' },
];

export const FLOW_ROW_3: FlowStep[] = [
  { id: 'track', step: '09', label: 'Track Progress', sublabel: 'Review stats in Source Analytics', status: 'Current' },
  { id: 'remind', step: '10', label: 'Auto Follow-Up Nudge', sublabel: 'Proposed smart reminder alert', status: 'Proposed' },
];

export const DESIGN_COLORS: ColorSwatch[] = [
  { name: 'Sidebar Dark', hex: '#0F172A', role: 'Left navigation rail', lightText: true },
  { name: 'Canvas Background', hex: '#F8FAFC', role: 'Main app backdrop', lightText: false },
  { name: 'Card Surface', hex: '#FFFFFF', role: 'Elevated containers', lightText: false },
  { name: 'Heading Text', hex: '#111827', role: 'Primary typography', lightText: true },
  { name: 'Body Text', hex: '#334155', role: 'Readable UI copy', lightText: true },
  { name: 'Primary Brand', hex: '#6D5DFC', role: 'CTAs & active states', lightText: true },
  { name: 'Primary Hover', hex: '#5b4be0', role: 'Interactive hover', lightText: true },
  { name: 'Secondary Accent', hex: '#8B5CF6', role: 'AI & highlight accents', lightText: true },
  { name: 'Success', hex: '#22C55E', role: 'Offers & positive status', lightText: true },
  { name: 'Warning', hex: '#F59E0B', role: 'Pending & attention', lightText: false },
];

export const UX_IMPROVEMENTS: ImprovementItem[] = [
  {
    area: 'Adding new applications',
    current: 'Users fill in company, role, source, resume, and stage fields manually in a form.',
    proposed: 'Proposed: Add a browser extension or URL paste shortcut to auto-fill basic role details.',
  },
  {
    area: 'Viewing linked details',
    current: 'Resume versions, recruiter contacts, and interview notes live in separate sidebar pages.',
    proposed: 'Proposed: Provide a compact side drawer inside each job card showing all linked items together.',
  },
  {
    area: 'Managing pipeline density',
    current: 'Eleven active stages create a wide horizontal board on smaller laptop screens.',
    proposed: 'Proposed: Group early or quiet stages into collapsible columns with quick filters.',
  },
  {
    area: 'Staying on top of follow-ups',
    current: 'Users check interviews and recruiter outreach separately when planning their week.',
    proposed: 'Proposed: Highlight overdue follow-ups and next interview prep inside one Dashboard queue.',
  },
];

export const FUTURE_SCOPE: FutureItem[] = [
  {
    title: 'Browser extension',
    description: 'Save job postings directly from company sites and job boards with one click.',
  },
  {
    title: 'Email connection',
    description: 'Sync recruiter replies and interview invites to keep status updates current.',
  },
  {
    title: 'Faster job entry',
    description: 'Paste a job link to pre-fill title, company, and description automatically.',
  },
  {
    title: 'Bulk application import',
    description: 'Bring existing spreadsheets into CareerFlow through CSV upload.',
  },
  {
    title: 'Better reminders',
    description: 'Gentle follow-up nudges for pending applications and upcoming interview rounds.',
  },
  {
    title: 'Improved progress tracking',
    description: 'Clearer weekly views showing response rates across roles and sources.',
  },
];
