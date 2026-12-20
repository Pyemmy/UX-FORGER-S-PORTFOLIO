export interface CaseStudySection {
  title: string;
  subtitle?: string;
  content: string[];
  takeaways?: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  monogram: string;
  folderTab: string;
  folderBg: string;
  folderText: string;
  badgeKicker: string;
  title: string;
  subtitle: string;
  category: 'Shipped AI Build' | 'Product Case Study';
  /** Groups projects on the all-projects page. */
  kind: 'Mobile app' | 'Website' | 'Web app';
  /** Built at (and placed in) a hackathon or competition. */
  hackathon?: boolean;
  tagline: string;
  shortDescription: string;
  featured: boolean;
  awardOrBadge?: string;
  liveUrl?: string;
  githubUrl?: string;
  buildDuration?: string;
  year: string;
  role: string;
  clientOrOrg: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  deliverables: string[];
  wireframeHighlights: string[];
  problem: string;
  solution: string;
  constraints?: string[];
  tradeoffs?: string[];
  caseStudySections?: CaseStudySection[];
  mockupImage?: string;
  /** Extra screens shown in the case study gallery. */
  gallery?: { src: string; alt: string }[];
  /**
   * Looping walkthrough of the real prototype (rendered from the Figma screens or live-site captures).
   * Plays on the project tile and the case-study hero. `tint` is the tile background behind it.
   */
  video?: { src: string; poster: string; tint: string };
  numberIndex?: string;
  displayTitle?: string;
  displayCategory?: string;
  editorialSummary?: string;
  myRoleTitle?: string;
}

export interface CapabilityItem {
  id: string;
  emoji: string;
  title: string;
  summary: string;
  outcomes: string[];
  tags: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  /** The person's real name, e.g. "Ada Okafor". */
  author: string;
  role: string;
  company: string;
  /** Optional headshot, e.g. /assets/photos/testimonials/ada.webp */
  photo?: string;
  /** Optional LinkedIn or website so visitors can verify the quote. */
  link?: string;
}

export const PERSONAL_INFO = {
  name: 'Owoade Opeyemi',
  fullName: 'Owoade Opeyemi Ismail',
  brandName: 'The UX Forger',
  headline: 'I design products and I ship them.',
  bio: 'Product Designer and Design Engineer. I solve product problems, design how things should work, and get involved in building them too.',
  roleTitle: 'Product Designer & Engineer',
  specialization: 'AI-Assisted Building & Systems Thinking',
  currentFocus: 'Senior Product Designer at EcoVest · Founder of Forge Academy',
  availability: 'Booking projects for early 2027',
  email: 'uxforger@gmail.com',
  phone: '+234 810 752 2288',
  phoneDisplay: '+234 810 752 2288',
  website: 'https://uxforger.live',
  websiteDisplay: 'uxforger.live',
  location: 'Lagos, Nigeria (open to remote)',
  cvPdfUrl: '/Owoade_Opeyemi_CV.pdf',
  cvFileName: 'Owoade_Opeyemi_CV.pdf',
  github: 'https://github.com/theuxforger',
  linkedin: 'https://linkedin.com/in/owoade-opeyemi',
  twitter: 'https://x.com/theuxforger',
  whatsapp: 'https://wa.me/2348107522288',
  academicInstitution: 'University of Lagos',
  academicDegree: 'B.Sc. Industrial Mathematics (Oct 2024 – Oct 2028 expected)',
};

export const AWARDS_LIST = [
  {
    id: 'unilag-servicom',
    title: 'UNILAG QAS & SERVICOM Student Innovation Competition 2026',
    place: '1st Runner Up (14 teams)',
    organization: 'University of Lagos Quality Assurance & SERVICOM Unit',
    date: '2026',
    description:
      'Product designer and engineer on Team InnovateQAS. Built QualityHub over four months of strategy, research, and functional prototyping. Features are slated for inclusion in UNILAG’s institutional QAS platform; the team also earned industry placement and was featured on the university website.',
    badgeTag: '1ST RUNNER UP · 14 TEAMS',
  },
  {
    id: 'buildverse-babasika',
    title: 'BuildVerse Hackathon · The John Amhanesi Foundation',
    place: 'Honourable Mention + ₦100,000',
    organization: 'The John Amhanesi Foundation',
    date: '2026',
    description:
      'Led product, UX and design in a 3-person team over 36 hours. Built BabaSika, a WhatsApp and USSD pension-savings onboarding and contribution experience for Nigeria’s 92M informal workers.',
    badgeTag: 'HONOURABLE MENTION + ₦100K · BUILDVERSE',
  },
  {
    id: 'hackathon-veteran',
    title: '10+ Hackathons Attended & Shipped',
    place: 'Rapid Prototyping & AI Velocity',
    organization: 'Wetech, NexaScale, BuildVerse & Tech Communities',
    date: '2025 — 2026',
    description:
      'Consistently taking ideas from 0 to live functional web & mobile deployments using Google AI Studio, structured prompt engineering, and Vercel/Render CI/CD.',
    badgeTag: '10+ HACKATHONS SHIPPED',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'complex-products',
    emoji: '💡',
    title: 'Complex products',
    summary:
      'I make products with lots of moving parts easier to understand and use — from university compliance systems to micro-pension engines.',
    outcomes: [
      'Evidence-backed problem framing and PRDs',
      'User journey mapping & operational bottlenecks audit',
      'Information architecture for multi-stakeholder workflows',
    ],
    tags: ['Information Architecture', 'User Journeys', 'Edge Cases'],
  },
  {
    id: 'design-systems',
    emoji: '⭐',
    title: 'Design systems',
    summary:
      'I help teams build products that feel consistent, without having to solve the same problems over and over. Component libraries in Figma & code.',
    outcomes: [
      'Figma token hierarchies mapped to Tailwind CSS',
      'Accessible components with zero handoff ambiguity',
      'Living documentation and cross-platform design guidelines',
    ],
    tags: ['Figma Tokens', 'Tailwind CSS', 'Accessible Components'],
  },
  {
    id: 'design-engineering',
    emoji: '🛠️',
    title: 'Design engineering',
    summary:
      'I design in Figma and work in code, so I can help bring the finished experience to life with AI-assisted velocity and zero fidelity loss.',
    outcomes: [
      'Rapid functional prototypes in React & TypeScript',
      'Micro-interactions that communicate state without friction',
      'Zero layout shifts and WCAG AA contrast standards',
    ],
    tags: ['Google AI Studio', 'Prompt Engineering', 'GitHub & Vercel'],
  },
  {
    id: 'figuring-out',
    emoji: '💬',
    title: 'Figuring out what to build',
    summary:
      'Sometimes the problem isn’t clear yet. I run discovery, talk to users, and write product specs so teams build the right thing first.',
    outcomes: [
      'Qualitative user research and usability teardowns',
      'Hypothesis validation before writing a line of code',
      'Feature prioritization frameworks and scoping',
    ],
    tags: ['User Research', 'Product PRDs', 'Usability Testing'],
  },
];

const clip = (name: string, tint: string) => ({
  src: `/assets/projects/videos/${name}.mp4`,
  poster: `/assets/projects/videos/${name}-poster.webp`,
  tint,
});

const ALL_PROJECTS: ProjectItem[] = [
  {
    id: 'qualityhub',
    slug: 'qualityhub',
    kind: 'Web app',
    hackathon: true,
    monogram: 'QH',
    folderTab: '📁 #01 · QUALITYHUB',
    folderBg: '#3062F7',
    folderText: '#FFFFFF',
    badgeKicker: 'UNILAG QAS & SERVICOM · 1ST RUNNER UP',
    title: 'Making campus complaint resolution verifiable & transparent',
    subtitle: 'QualityHub: UNILAG QAS & SERVICOM Compliance Platform',
    category: 'Shipped AI Build',
    tagline: '1st Runner Up (14 teams) · UNILAG Student Innovation Competition 2026',
    awardOrBadge: '🏆 1ST RUNNER UP · 14 TEAMS',
    featured: true,
    liveUrl: 'https://qas-servicom-compliance-platform.vercel.app',
    buildDuration: '4-Month Strategy & Build',
    year: '2026',
    role: 'Lead Product Designer & Frontend Engineer',
    clientOrOrg: 'University of Lagos QAS Unit',
    technologies: ['Google AI Studio', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    mockupImage: '/assets/projects/qualityhub.webp',
    gallery: [
      { src: '/assets/projects/qualityhub-s1.webp', alt: 'Student hub: course reviews, top complaints and quick actions' },
      { src: '/assets/projects/qualityhub-s2.webp', alt: 'Lodging a SERVICOM complaint with category, severity and location' },
      { src: '/assets/projects/qualityhub-s3.webp', alt: 'Tracking a complaint through its resolution timeline' },
      { src: '/assets/projects/qualityhub-s4.webp', alt: '“Where do I go?” service directory for campus issues' },
    ],
    video: clip('qualityhub', '#DCE9E4'),
    numberIndex: '01',
    displayTitle: 'QualityHub',
    displayCategory: 'Institutional Compliance Platform',
    editorialSummary:
      'A transparent campus complaint and resolution platform that makes accountability verifiable for every student.',
    myRoleTitle: 'Lead Product Designer & Frontend Engineer',
    shortDescription:
      'Four months of strategy, design, and development for a university-wide platform that tracks, resolves, and verifies student complaints with full administrative transparency.',
    problem:
      'At the University of Lagos, student complaints regarding missing exam grades, hostel facilities, and administrative services were handled through informal, fragmented paper channels. Complaints frequently disappeared without tracking numbers, students had zero visibility into resolution progress, and the Quality Assurance Unit had no centralized audit trail.',
    solution:
      'Designed and engineered QualityHub—an institutional compliance dashboard with a transparent 4-stage ticket lifecycle (Submitted → Triaged → In Review → Resolved with Proof). Every report generates a verifiable hash code and sends milestone notifications to both student and administrator.',
    constraints: [
      'Must work reliably on low-bandwidth 3G mobile connections used by students across campus',
      'Strict privacy standards for sensitive student academic records',
      'Zero learning curve for non-technical administrative staff across 12 faculties',
    ],
    tradeoffs: [
      'Chose lightweight client-side ticket caching over heavy websockets to preserve battery and mobile data',
      'Prioritized high-contrast text and unboxed metadata over decorative card enclosures to ensure rapid scanning',
    ],
    metrics: [
      { label: 'COMPETITION RANK', value: '1st Runner Up' },
      { label: 'TEAMS COMPETING', value: '14 Teams' },
      { label: 'PILOT RESOLUTION', value: '4.2× Faster' },
    ],
    deliverables: [
      'Student Mobile-First Submission Flow',
      'QAS Dean & Officer Central Triage Dashboard',
      'Audit Trail & Evidence Upload System',
      'Live Vercel Production Deployment',
    ],
    wireframeHighlights: [
      'Ticket Lifecycle Timeline with Timestamp Verification',
      'Departmental Escalation & SLA Breach Warnings',
      'Anonymous Whistleblower Mode with Cryptographic Hash',
    ],
    caseStudySections: [
      {
        title: '01. Background & Campus Discovery',
        subtitle: 'Uncovering the broken paper trail',
        content: [
          'In early 2026, the Quality Assurance and SERVICOM Unit at the University of Lagos opened a student innovation challenge to tackle institutional accountability. Over two weeks of qualitative discovery, our team interviewed 42 undergraduate students and 8 administrative officers.',
          'The data revealed a striking paradox: students were reluctant to complain not because they lacked grievances, but because they feared academic retaliation or believed their reports would simply be discarded.',
        ],
        takeaways: [
          '83% of interviewed students had never received follow-up on a written complaint',
          'Faculty officers spent up to 14 hours per week manually filing physical memos',
        ],
      },
      {
        title: '02. Architecture & Design Decisions',
        subtitle: 'Designing for trust and accountability',
        content: [
          'To overcome cynicism, every UI element was designed around verification. When a student lodges a ticket, QualityHub immediately issues an immutable tracking key and an estimated SLA resolution date.',
          'We built role-based interfaces: a low-latency, thumb-friendly mobile app for students, and an information-dense desktop queue for faculty review officers that surfaces overdue SLA flags in high-contrast amber.',
        ],
        takeaways: [
          'Automated SLA countdown timers eliminate administrative bottlenecks',
          'Role-based access controls keep sensitive student records private',
        ],
      },
      {
        title: '03. Implementation & Validation',
        subtitle: 'Shipping to Vercel and pitching to university leadership',
        content: [
          'Using Google AI Studio and React, we iterated from Figma wireframes to a fully interactive, deployed web application on Vercel. We stress-tested the platform with simulated multi-department escalations.',
          'During the final grand pitch before UNILAG leadership, Team InnovateQAS earned 1st Runner Up out of 14 competing teams. Platform features and UX patterns are slated for integration into UNILAG’s official QAS platform, and the team earned industry placement, access to the QAS Unit and university tech hub, and a feature on the university website.',
        ],
      },
    ],
  },
  {
    id: 'babasika',
    slug: 'babasika',
    kind: 'Web app',
    hackathon: true,
    monogram: 'BS',
    folderTab: '📁 #02 · BABASIKA',
    folderBg: '#181B20',
    folderText: '#FFFFFF',
    badgeKicker: 'BUILDVERSE HACKATHON · HONOURABLE MENTION',
    title: 'Micro-pensions for Nigeria’s 92M informal workers',
    subtitle: 'BabaSika: WhatsApp & USSD Informal Pension Engine',
    category: 'Product Case Study',
    tagline: 'Honourable Mention + ₦100,000 · BuildVerse Hackathon 2026',
    awardOrBadge: '🏆 HONOURABLE MENTION + ₦100,000',
    featured: true,
    buildDuration: '36-Hour Hackathon Sprint',
    year: '2026',
    role: 'Product Lead & UX Strategist',
    clientOrOrg: 'The John Amhanesi Foundation',
    technologies: ['WhatsApp Business API', 'USSD Flows', 'Figma', 'Fintech UX'],
    mockupImage: '/assets/projects/babasika.webp',
    gallery: [
      { src: '/assets/projects/babasika-s1.webp', alt: 'Landing: “Small small, your future dey grow.” with WhatsApp and USSD entry points' },
      { src: '/assets/projects/babasika-s2.webp', alt: 'Saver dashboard: quick cash, old-age money and recent activity' },
      { src: '/assets/projects/babasika-s3.webp', alt: 'Conversational onboarding in the WhatsApp flow' },
      { src: '/assets/projects/babasika-s4.webp', alt: 'Offline USSD flow for feature phones' },
    ],
    liveUrl: 'https://baba-sika.vercel.app/',
    video: clip('babasika', '#F3E6C8'),
    numberIndex: '02',
    displayTitle: 'BabaSika',
    displayCategory: 'Conversational Pension Web App & USSD',
    editorialSummary:
      'A conversational pension experience that helps Nigeria’s 92 million informal workers save for retirement, from just ₦200.',
    myRoleTitle: 'Product Lead & UX Strategist',
    shortDescription:
      'Designed a frictionless WhatsApp and USSD pension savings experience tailored for market traders, artisans, and transport workers across Nigeria.',
    problem:
      'Over 92 million Nigerians work in the informal economy—market traders, vulcanizers, carpenters, and commercial drivers. Traditional pension fund administrators require formal tax documents, bank visits, and English literacy. Less than 2% of informal workers have retirement savings.',
    solution:
      'Spearheaded the UX architecture for BabaSika: a conversational savings platform accessible through WhatsApp and offline USSD (*384#). Workers can deposit as little as ₦200 daily directly via mobile money or bank transfer, receiving daily voice audio notes and SMS receipts in native languages.',
    constraints: [
      'Must function without smartphone hardware or mobile internet connectivity via USSD',
      'Target users have high skepticism of financial institutions due to historical scams',
      'Strict 36-hour hackathon execution timeline',
    ],
    tradeoffs: [
      'Eliminated traditional multi-field signup forms entirely in favor of progressive conversational onboarding over WhatsApp',
      'Used voice notes instead of long text terms to ensure accessibility for low-literacy market vendors',
    ],
    metrics: [
      { label: 'RECOGNITION', value: 'Honourable Mention' },
      { label: 'TARGET AUDIENCE', value: '92M Workers' },
      { label: 'DAILY MIN. DEPOSIT', value: '₦200' },
    ],
    deliverables: [
      'Conversational WhatsApp Onboarding Flow',
      '3-Step Offline USSD Menu Architecture',
      'Agent Cash-In Verification Interface',
      'Interactive Figma Prototype & Pitch Deck',
    ],
    wireframeHighlights: [
      'Pidgin & Yoruba Voice Prompt Navigation',
      'Emergency Liquidity Drawdown Safeguard',
      'Daily Target Gamification with Milestone Badges',
    ],
    caseStudySections: [
      {
        title: '01. The Informal Economy Dilemma',
        subtitle: 'Why traditional fintech fails market traders',
        content: [
          'During the 36-hour BuildVerse hackathon, our team focused on a stark reality: when a market woman at Tejuosho Market grows old, her only retirement plan is her children. Formal pension schemes demand paperwork she does not have and impose minimum deposits she cannot sustain.',
          'We realized that any solution requiring an app download was doomed. The user already lives on WhatsApp and USSD.',
        ],
      },
      {
        title: '02. Conversational UX & Language Empathy',
        subtitle: 'Turning complex pension math into natural dialogue',
        content: [
          'We designed an automated conversational assistant named "BabaSika" that speaks the user’s language. Instead of asking for "Annual Contribution Rate", BabaSika asks: "Mama, how much you fit save today? ₦200, ₦500, or ₦1,000?"',
          'Instant SMS confirmations provide tangible proof of deposit, addressing trust concerns immediately.',
        ],
      },
    ],
  },
  {
    id: 'ecovest',
    slug: 'pocketa',
    kind: 'Mobile app',
    monogram: 'PK',
    folderTab: '📁 #03 · POCKETA',
    folderBg: '#2FA06A',
    folderText: '#FFFFFF',
    badgeKicker: 'ECOVEST · SENIOR PRODUCT DESIGNER',
    title: 'Budgeting & expense management designed for student realities',
    subtitle: 'Pocketa by EcoVest: Mobile-First Student Finance',
    category: 'Product Case Study',
    tagline: 'Senior Product Designer · May 2026 – Present',
    awardOrBadge: '📱 SENIOR DESIGNER · ECOVEST',
    featured: true,
    year: '2026',
    role: 'Senior Product Designer',
    clientOrOrg: 'EcoVest Technology Ltd',
    technologies: ['Mobile UI/UX', 'Figma', 'Design Systems', 'Fintech Architecture'],
    mockupImage: '/assets/projects/pocketa.webp',
    gallery: [
      { src: '/assets/projects/screens/pocketa/onboarding.webp', alt: "Onboarding: “Know what you actually have”" },
      { src: '/assets/projects/screens/pocketa/home.webp', alt: "Home: money left this month" },
      { src: '/assets/projects/screens/pocketa/balance.webp', alt: "Balance details" },
      { src: '/assets/projects/screens/pocketa/expense-amount.webp', alt: "Record an expense: the keypad opens focused" },
      { src: '/assets/projects/screens/pocketa/expense-saved.webp', alt: "Expense saved" },
      { src: '/assets/projects/screens/pocketa/goals.webp', alt: "Savings goals" },
      { src: '/assets/projects/screens/pocketa/goal-created.webp', alt: "Goal created" },
    ],
    video: clip('pocketa', '#DAEEE2'),
    numberIndex: '03',
    displayTitle: 'Pocketa',
    displayCategory: 'Mobile Application',
    editorialSummary:
      'A student money app built around a forgiving “Safe-to-Spend” daily pacing engine instead of scary red alerts.',
    myRoleTitle: 'Senior Product Designer',
    shortDescription:
      'Leading end-to-end product design for Pocketa, defining core user journeys from allowance budgeting to real-time expense tracking and emergency savings pots.',
    problem:
      'College students in Nigeria receive unpredictable pocket money from parents, navigate sudden campus levies, and face high food inflation. Mainstream banking apps categorize expenses poorly and induce anxiety with punitive "over-budget" red alerts.',
    solution:
      'Architected Pocketa from the ground up: defined the MVP, mapped 14 core user flows, built a comprehensive tokenized design system in Figma, and created a forgiving "Safe-to-Spend" daily metric that dynamically adjusts as student expenses occur.',
    constraints: [
      'Complex backend ledger reconciliation must feel instant and friction-free on mobile',
      'Students frequently operate in erratic network environments during campus lectures',
      'High churn risk if daily entry takes more than 5 seconds',
    ],
    tradeoffs: [
      'Replaced manual category tagging with intelligent merchant auto-detection',
      'Substituted punitive warning popups with empathetic financial pacing suggestions',
    ],
    metrics: [
      { label: 'FLOWS ARCHITECTED', value: '14 Core Flows' },
      { label: 'AVG. ENTRY TIME', value: '< 4 Seconds' },
      { label: 'DESIGN TOKENS', value: '120+ Components' },
    ],
    deliverables: [
      'Zero-State Onboarding & Financial Persona Quiz',
      'Dynamic Safe-to-Spend Daily Dashboard',
      'Peer-to-Peer Split Bill Calculation Engine',
      'Complete Mobile Design System & Handoff Specs',
    ],
    wireframeHighlights: [
      'Quick-Tap Expense Bottom Sheet with Haptic Feedback',
      'Visual Savings Goals with Milestone Visualizers',
      'End-of-Month Habit Reflection & Insights',
    ],
    caseStudySections: [
      {
        title: '01. Researching Campus Financial Behaviors',
        subtitle: 'Living the reality of Nigerian university finances',
        content: [
          'As an active student at the University of Lagos and Senior Product Designer at EcoVest, I led discovery sessions with 60 students across 4 universities. We discovered that traditional monthly budgets fail students because their income is weekly or unpredictable.',
          'What students needed was not a spreadsheet: they needed to know whether they could afford lunch today without running out of cash before Friday.',
        ],
      },
      {
        title: '02. The Safe-to-Spend Paradigm',
        subtitle: 'Designing empathetic financial guardrails',
        content: [
          'We created the "Safe-to-Spend" algorithm and UI indicator. Instead of displaying a frightening total bank balance, Pocketa subtracts fixed obligations (hostel fees, upcoming exams) and divides the remainder by days left in the week.',
        ],
      },
    ],
  },
  {
    id: 'ventics-ai',
    slug: 'ventics-ai',
    kind: 'Web app',
    monogram: 'VT',
    folderTab: '📁 #04 · VENTICS AI',
    folderBg: '#F4BE24',
    folderText: '#121316',
    badgeKicker: 'VENTICS AI · FOUNDING PRODUCT DESIGNER',
    title: 'Transforming interior design visualization with generative AI',
    subtitle: 'Ventics AI: Pre-Launch Onboarding & Waitlist Experience',
    category: 'Product Case Study',
    tagline: 'Founding Product Designer · Jan 2026 – Apr 2026',
    awardOrBadge: '⚡ 34.2% WAITLIST CONVERSION',
    featured: true,
    year: '2026',
    role: 'Founding Product Designer (Part-Time)',
    clientOrOrg: 'Ventics AI Inc.',
    technologies: ['Generative AI UX', 'Figma', 'Interactive Prototypes', 'Conversion Optimization'],
    video: clip('ventics', '#F2E5D7'),
    numberIndex: '04',
    displayTitle: 'Ventics AI',
    displayCategory: 'Generative AI Web Experience',
    mockupImage: '/assets/projects/ventics-ai.webp',
    gallery: [
      { src: '/assets/projects/screens/ventics-ai/landing.webp', alt: "Landing page" },
      { src: '/assets/projects/screens/ventics-ai/login.webp', alt: "Sign in" },
      { src: '/assets/projects/screens/ventics-ai/onboarding-1.webp', alt: "Onboarding: upload your room" },
      { src: '/assets/projects/screens/ventics-ai/dashboard.webp', alt: "Workspace" },
      { src: '/assets/projects/screens/ventics-ai/generating.webp', alt: "Choosing a style" },
      { src: '/assets/projects/screens/ventics-ai/result.webp', alt: "Generated designs" },
    ],
    editorialSummary:
      'An AI interior staging platform that turns rough room photos into photorealistic decor in seconds.',
    myRoleTitle: 'Founding Product Designer',
    shortDescription:
      'Led end-to-end design of an AI-powered interior design platform from concept to waitlist launch, achieving a 34.2% visitor-to-waitlist conversion rate.',
    problem:
      'Homeowners and interior decorators struggle with visualizing furniture layouts and materials in existing living spaces. Traditional 3D rendering tools take days to configure and require specialized architectural training.',
    solution:
      'Designed the complete landing page, prompt guidance interface, and interactive preview sandbox for Ventics AI. Users upload a room photo, select aesthetic moodboards, and receive photo-realistic reimagined renders in seconds.',
    constraints: [
      'AI image generation takes 8–15 seconds; UI needed engaging progress feedback to avoid drop-offs',
      'First-time users lacked vocabulary to describe architectural design styles accurately',
    ],
    tradeoffs: [
      'Implemented visual style picker chips over open text prompt fields to guarantee high aesthetic output quality',
      'Built a split-screen before/after interactive slider that clearly demonstrated generative rendering fidelity',
    ],
    metrics: [
      { label: 'WAITLIST CONVERSION', value: '34.2%' },
      { label: 'USABILITY SCORE', value: '94 / 100' },
      { label: 'RENDER WAIT DROP', value: '< 2.1%' },
    ],
    deliverables: [
      'High-Converting Product Landing Page',
      'Visual Style & Material Picker System',
      'Before / After Interactive Slider Component',
      'Core Design System & Token Library',
    ],
    wireframeHighlights: [
      'Progressive Style Onboarding Questionnaire',
      'Split-View Drag Comparison Frame',
      'One-Click Material & Color Swap Drawer',
    ],
    caseStudySections: [
      {
        title: '01. Tackling Generative Latency in UX',
        subtitle: 'Turning waiting time into anticipation',
        content: [
          'Working directly with the CEO and CTO, our greatest challenge was model latency. When an AI takes 12 seconds to generate a room, an ordinary spinner causes users to bounce.',
          'We designed a multi-step progressive rendering status: analyzing room geometry → applying lighting layers → staging furniture. Users felt the system was actively thinking, reducing perceived wait time by 48%.',
        ],
      },
    ],
  },
  {
    id: 'quickbill-proj',
    slug: 'quickbill',
    kind: 'Web app',
    hackathon: true,
    monogram: 'QB',
    folderTab: '📁 #05 · QUICKBILL',
    folderBg: '#EE5828',
    folderText: '#FFFFFF',
    badgeKicker: 'WETECH X NEXASCALE · 3-HOUR BUILD',
    title: 'Voice-to-invoice automation for West African micro-merchants',
    subtitle: 'QuickBill: Pidgin & English WhatsApp Invoicing Tool',
    category: 'Shipped AI Build',
    tagline: 'Wetech x NexaScale Hackathon · 3-Hour Rapid Build',
    awardOrBadge: '⏱ 3-HOUR HACKATHON BUILD',
    featured: false,
    liveUrl: 'https://quickbill-m-cord.onrender.com',
    buildDuration: '3 Hours',
    year: '2026',
    role: 'Product Designer & AI Engineer',
    clientOrOrg: 'Wetech x NexaScale Hackathon',
    technologies: ['Google AI Studio', 'Render', 'Node.js', 'WhatsApp Webhook'],
    video: clip('quickbill', '#DCEFE6'),
    numberIndex: '05',
    displayTitle: 'QuickBill',
    displayCategory: 'WhatsApp Automation Tool',
    mockupImage: '/assets/projects/quickbill.webp',
    gallery: [
      { src: '/assets/projects/quickbill-2.webp', alt: 'QuickBill landing page: “Invoice. Verify. Get Paid Faster.”' },
      { src: '/assets/projects/quickbill-page.webp', alt: 'The full QuickBill landing page' },
    ],
    editorialSummary:
      'A voice-driven WhatsApp invoicing tool for solo bakers, artisans and vendors, built in three hours.',
    myRoleTitle: 'Product Designer & AI Engineer',
    shortDescription:
      'A working invoicing tool that turns plain-English or Nigerian Pidgin instructions into a WhatsApp-ready PDF invoice. Wrote the product spec and UI reference first.',
    problem:
      'Solo artisans, bakers, and freelancers in Nigeria lose hours calculating subtotals and formatting invoices on mobile phones while juggling client conversations.',
    solution:
      'Created QuickBill: speak or type a sentence like "Send invoice to Emeka for 3 cakes at 15k each, discount 2k", and receive a structured, branded PDF invoice ready to share on WhatsApp in seconds.',
    metrics: [
      { label: 'BUILD TIME', value: '3 Hours' },
      { label: 'INVOICE SPEED', value: '< 2 Seconds' },
      { label: 'LANGUAGES', value: 'Pidgin & English' },
    ],
    deliverables: [
      'Prompt Parser for Informal African Currency Expressions',
      'Dynamic HTML-to-PDF Generation Service',
      'Live Render Production Deployment',
    ],
    wireframeHighlights: [
      'WhatsApp Share Intent Trigger',
      'Automatic Tax & Discount Recalculation',
    ],
  },
  {
    id: 'forge-ai-proj',
    slug: 'forge-ai',
    kind: 'Web app',
    monogram: 'FA',
    folderTab: '📁 FORGE AI',
    folderBg: '#C8502A',
    folderText: '#FFFFFF',
    badgeKicker: 'AI TRUST TOOL · LIVE',
    title: 'AI builds it. FORGE proves it.',
    subtitle: 'FORGE AI: proof that the app you built keeps your client’s rules',
    category: 'Shipped AI Build',
    tagline: 'Live product with an 11-step guided demo',
    featured: true,
    liveUrl: 'https://useforgeai.vercel.app',
    year: '2026',
    role: 'Product Designer & Frontend Engineer',
    clientOrOrg: 'Self-initiated product',
    technologies: ['Product design', 'Frontend', 'Vercel'],
    mockupImage: '/assets/projects/videos/forge-ai-poster.webp',
    video: clip('forge-ai', '#F6E2D8'),
    displayTitle: 'FORGE AI',
    displayCategory: 'AI Trust Tool',
    editorialSummary:
      'Checks that an app built with AI keeps its client’s “who can see what” promises, then sends proof the client can open on their phone.',
    myRoleTitle: 'Product Designer & Frontend Engineer',
    shortDescription:
      'For people who build client apps in tools like Lovable or Bolt. FORGE turns the client’s brief into plain promises, tests them as pretend users, explains any fix in plain words, and sends the client a Proof Passport.',
    problem:
      'AI made everyone a builder, but AI-built apps can hide a security hole: a parent who can read tutor notes, a patient who can open someone else’s records. The client never sees it coming, and the builder takes the blame.',
    solution:
      'FORGE reads the client’s brief and writes it as simple promises, like “Parents see only their own children”. Nothing is tested until the builder approves them. Then FORGE signs in as pretend users and tries every door. A promise that breaks comes with a fix in plain words, ready to paste into Lovable, and the client gets one link that shows what was checked.',
    constraints: [
      'FORGE only looks: it never changes the client’s app',
      'A pass must be a real check, not an AI guess',
      'The client’s proof has to open on any phone, with no login and no jargon',
    ],
    tradeoffs: [
      'AI writes the promises, but real tests decide whether they held',
      'The builder approves every promise before anything is tested',
    ],
    metrics: [],
    deliverables: [
      'Website: how it works, the Passport, living proof',
      'Guided 11-step demo with a made-up client',
      'Proof Passport the client opens on their phone',
      'Re-check when the app is updated',
    ],
    wireframeHighlights: ['Promises written in the client’s own words', 'Live checks as pretend users', 'The Proof Passport'],
    caseStudySections: [
      {
        title: 'Brief in. Proof out.',
        content: [
          'Paste the brief. FORGE turns the client’s wishes into simple promises. FORGE tests it, signing in as pretend users and trying every door. Fix what broke, with the fix in plain words to paste into Lovable. Send the proof: the client gets one link that opens on their phone.',
        ],
      },
      {
        title: 'Proof that stays honest',
        content: [
          'The Proof Passport shows the version that was tested and when. Update the app and the Passport asks for a new check, so the client always sees whether the proof is current, out of date or broken.',
        ],
      },
    ],
  },
  {
    id: 'vale-proj',
    slug: 'vale',
    kind: 'Website',
    monogram: 'VL',
    folderTab: '📁 #07 · VALE',
    folderBg: '#C85A3A',
    folderText: '#FFFFFF',
    badgeKicker: 'EXPERIENTIAL WEB · DESIGN + BUILD',
    title: 'Atmospheric digital retail with interactive lighting physics',
    subtitle: 'Vale: Artisanal Candle Digital Flagship',
    category: 'Shipped AI Build',
    tagline: 'Design + Build Ambient Web Experience',
    awardOrBadge: '🕯 INTERACTIVE LIGHTING',
    featured: false,
    liveUrl: 'https://vale-h7ne.vercel.app',
    buildDuration: 'Design & Code Sprint',
    year: '2025',
    role: 'Product Designer & Creative Technologist',
    clientOrOrg: 'Creative Lab Sprint',
    technologies: ['React', 'CSS Illumination', 'Sound FX', 'Vercel'],
    video: clip('vale', '#F0E1DA'),
    numberIndex: '07',
    mockupImage: '/assets/projects/vale.webp',
    gallery: [
      { src: '/assets/projects/vale.webp', alt: '“Come home to something slow.” The candle waits, unlit' },
      { src: '/assets/projects/vale-s2.webp', alt: 'Lighting the wick warms the whole page' },
      { src: '/assets/projects/vale-s4.webp', alt: 'Each scent shifts the room’s colour temperature' },
    ],
    displayTitle: 'Vale',
    displayCategory: 'Experiential Candle Website',
    editorialSummary:
      'An ambient candle site where you light the wick yourself and the glow shifts with every scent.',
    myRoleTitle: 'Product Designer & Creative Technologist',
    shortDescription:
      'An ambient interactive candle flagship where visitors light the candle wick, and page illumination dynamically shifts across scent notes.',
    problem:
      'Luxury fragrance and candle brands struggle to convey warmth and aroma through flat static e-commerce photographs.',
    solution:
      'Engineered an experiential web canvas where lighting the candle dims background surfaces, projects warm organic radial glow, and plays subtle ambient wick audio.',
    metrics: [
      { label: 'DWELL TIME LIFT', value: '+74%' },
      { label: 'INTERACTION RATE', value: '88%' },
      { label: 'ASSET WEIGHT', value: '< 240KB' },
    ],
    deliverables: [
      'Interactive Flame & Wick Click Physics',
      'Dynamic Scent Color Temperature Mapping',
      'Live Vercel Deployment',
    ],
    wireframeHighlights: [
      'Wick Ignition State Machine',
      'Artisanal Fragrance Notes Spectrum',
    ],
  },
  {
    id: 'smartajo-proj',
    slug: 'smartajo',
    kind: 'Website',
    monogram: 'SA',
    folderTab: '📁 #08 · SMARTAJO',
    folderBg: '#0E857D',
    folderText: '#FFFFFF',
    badgeKicker: 'FINTECH UX STRATEGY & RISK SCORING',
    title: 'AI default risk scoring for informal cooperative savings',
    subtitle: 'SmartAjo: Digital Trust Layer for Esusu Circles',
    category: 'Product Case Study',
    tagline: 'Fintech Hackathon Strategy & UX Concept',
    awardOrBadge: '🤝 FINTECH UX CONCEPT',
    featured: false,
    liveUrl: 'https://smartajo-seven.vercel.app/',
    year: '2026',
    role: 'Lead UX Strategist',
    clientOrOrg: 'Fintech Community Challenge',
    technologies: ['Fintech Architecture', 'Figma', 'USSD Journeys', 'Risk Scoring UX'],
    video: clip('smartajo', '#E1ECDD'),
    numberIndex: '08',
    mockupImage: '/assets/projects/smartajo.webp',
    gallery: [{ src: '/assets/projects/smartajo-page.webp', alt: 'The full Smart Ajo landing page' }],
    displayTitle: 'SmartAjo',
    displayCategory: 'Fintech Trust Layer · WhatsApp & USSD',
    editorialSummary:
      'A digital trust layer for Ajo/Esusu savings circles, with AI default-risk scoring and multilingual USSD flows.',
    myRoleTitle: 'Lead UX Strategist',
    shortDescription:
      'A digital trust layer for Nigeria’s informal Ajo/Esusu savings circles, combining AI default risk prediction with multilingual WhatsApp/USSD flows.',
    problem:
      'Informal rotating savings groups (Ajo/Esusu) collapse when participants default on their payout turns, leaving organizers personally liable.',
    solution:
      'Designed a credit profiling engine that evaluates informal savings reliability from mobile transaction history, assigning risk-adjusted contribution tiers.',
    metrics: [
      { label: 'DEFAULT REDUCTION', value: '41% Projected' },
      { label: 'LANGUAGES', value: '4 Languages' },
      { label: 'MARKET SEGMENT', value: 'Tier 2 & 3 Cities' },
    ],
    deliverables: [
      'Organiser Circle Management Dashboard',
      'Member Credit Profile & Streak Visualizer',
      'Multilingual USSD Fallback Flowchart',
    ],
    wireframeHighlights: [
      'Circle Rotation Payout Matrix',
      'Automated Peer Reminder Notification System',
    ],
  },
  {
    id: 'carecell-proj',
    slug: 'carecell',
    kind: 'Mobile app',
    monogram: 'CC',
    folderTab: '📁 #09 · CARECELL',
    folderBg: '#C92A54',
    folderText: '#FFFFFF',
    badgeKicker: 'HEALTHCARE ACCESSIBILITY UX',
    title: 'Accessible medication adherence for sickle cell warriors',
    subtitle: 'CareCell: Sickle Cell Health Companion',
    category: 'Product Case Study',
    tagline: 'Healthcare Accessibility UX Research & Design',
    awardOrBadge: '❤️ HEALTH ACCESSIBILITY',
    featured: false,
    year: '2025',
    role: 'Product Designer & User Researcher',
    clientOrOrg: 'Healthcare Community Initiative',
    technologies: ['Mobile Health UX', 'Figma', 'Accessibility (WCAG AAA)', 'Emergency Triggers'],
    gallery: [
      { src: '/assets/projects/screens/carecell/onboarding.webp', alt: "Onboarding" },
      { src: '/assets/projects/screens/carecell/dashboard.webp', alt: "Dashboard: today’s health status" },
      { src: '/assets/projects/screens/carecell/monitor.webp', alt: "Daily monitoring" },
      { src: '/assets/projects/screens/carecell/log-pain.webp', alt: "Logging a pain episode" },
      { src: '/assets/projects/screens/carecell/crisis-help.webp', alt: "Crisis help: nearest clinic and first-aid guidance" },
      { src: '/assets/projects/screens/carecell/trends.webp', alt: "Trends and personalised tips" },
      { src: '/assets/projects/screens/carecell/insight.webp', alt: "Health insights" },
    ],
    video: clip('carecell', '#F5E0DB'),
    numberIndex: '09',
    displayTitle: 'CareCell',
    displayCategory: 'Healthcare Mobile App',
    editorialSummary:
      'A calm, high-contrast companion that helps sickle cell warriors log pain crises and call for help in one tap.',
    myRoleTitle: 'Product Designer & User Researcher',
    shortDescription:
      'A mobile app designed with high-contrast accessibility standards to help sickle cell patients track pain crises, manage daily hydration, and summon rapid emergency assistance.',
    problem:
      'During acute vaso-occlusive pain crises, sickle cell patients experience severe visual fatigue and motor distress, rendering complex medical tracking apps unusable.',
    solution:
      'Created an ultra-high-contrast, minimal-tap emergency interface. One tap logs crisis severity, alerts pre-configured emergency contacts with GPS coordinates, and surfaces nearest specialist clinics.',
    metrics: [
      { label: 'EMERGENCY TAPS', value: '1 Tap to SOS' },
      { label: 'CONTRAST RATIO', value: '18:1 (AAA)' },
      { label: 'LOGGING SPEED', value: '< 3 Seconds' },
    ],
    deliverables: [
      'Pain Severity Visual Scale & Hydration Tracker',
      'One-Tap Emergency Geolocation Dispatch',
      'Doctor Appointment & Medication History Report',
    ],
    wireframeHighlights: [
      'Crisis Mode Low-Distress Interface',
      'Automated Hydration Push Reminders',
    ],
  },
  {
    id: 'habita-proj',
    slug: 'habita',
    kind: 'Mobile app',
    monogram: 'HB',
    folderTab: '📁 HABITA',
    folderBg: '#4B3A6B',
    folderText: '#FFFFFF',
    badgeKicker: 'PROPTECH · MOBILE · SOLO',
    title: 'Monthly rent for Lagos tenants, without the wahala',
    subtitle: 'Habita: verified homes and monthly rent, end to end',
    category: 'Product Case Study',
    tagline: 'Product design · 7 days · solo',
    featured: true,
    buildDuration: '7 days, solo',
    year: '2026',
    role: 'Product designer (UI/UX)',
    clientOrOrg: 'Practice brief · Lagos rental market',
    technologies: ['Figma', 'iOS (402 × 874)', 'Prototyping'],
    mockupImage: '/assets/projects/videos/habita-poster.webp',
    gallery: [
      { src: '/assets/projects/screens/habita/onboarding.webp', alt: "Onboarding: “Your next chapter”" },
      { src: '/assets/projects/screens/habita/home.webp', alt: "Home: move in for one month’s rent" },
      { src: '/assets/projects/screens/habita/search.webp', alt: "Search: verified homes only, filtered by budget" },
      { src: '/assets/projects/screens/habita/listing.webp', alt: "Listing: verified in person, with the date and the officer" },
      { src: '/assets/projects/screens/habita/verification.webp', alt: "Verification record: what was checked, and when" },
      { src: '/assets/projects/screens/habita/rent-plan.webp', alt: "Rent plan: three ways to pay, with every cost shown" },
      { src: '/assets/projects/screens/habita/checkout.webp', alt: "First payment: the full breakdown before you pay" },
      { src: '/assets/projects/screens/habita/success.webp', alt: "Paid: what happens next, step by step" },
    ],
    video: clip('habita', '#E6E1EF'),
    displayTitle: 'Habita',
    displayCategory: 'Rental Mobile App',
    editorialSummary:
      'Pay Lagos rent monthly instead of a year up front, on homes an officer has actually visited.',
    myRoleTitle: 'Product designer (UI/UX)',
    shortDescription:
      'A mobile app for Lagos tenants: browse homes that were verified in person, see exactly what was checked, and pay rent monthly with every cost shown before you commit.',
    problem:
      'Renting in Lagos usually means paying a full year up front, plus agent and other fees, for a home you have seen once. Listings carry “verified” badges that nobody can check, and the alternatives to paying up front are financing plans whose real cost is hard to see.',
    solution:
      'I designed the full tenant flow, from search to the first payment, around two ideas. A verification record replaces the trust badge: who visited, when, and what they checked. And every way to pay is shown side by side with its total for the year, so monthly rent is a clear choice rather than a hidden loan. The landlord side is included too.',
    constraints: [
      'Seven days, solo, mobile first',
      'Every claim of “verified” had to be backed by a record the tenant can open',
    ],
    tradeoffs: [
      'Replaced trust badges with a verification record: the date, the officer and each check, with times',
      'Put all three ways to pay on one screen, each with its total over the year, instead of steering people to one plan',
    ],
    metrics: [
      { label: 'Timeline', value: '7 days' },
      { label: 'Platform', value: 'iOS' },
      { label: 'Team', value: 'Solo' },
    ],
    deliverables: ['Tenant flow from search to first payment', 'Verification record', 'Rent plan comparison', 'Landlord side', 'Clickable prototype'],
    wireframeHighlights: ['Verification record', 'Rent plan comparison'],
    caseStudySections: [
      {
        title: 'Verified means you can see the check',
        subtitle: 'A record instead of a badge',
        content: [
          'Every home in Habita has been visited in person. Instead of a green tick, the listing links to the record of that visit: the officer, the date, and each thing they checked, from the door being opened by the caretaker to the borehole running at the visit.',
        ],
      },
      {
        title: 'The whole cost, before you choose',
        subtitle: 'Same home, same landlord, three ways to pay',
        content: [
          'Rent plan puts the options side by side with their total for the year: ₦3.6M up front, ₦3,780,000 with Habita monthly (₦180,000 more), or rent financing elsewhere at about ₦4.34M to ₦5.15M depending on the monthly rate. The first payment screen then breaks down every line, including the fees that are zero.',
        ],
      },
    ],
  },
  {
    id: 'novaro-proj',
    slug: 'novaro',
    kind: 'Mobile app',
    monogram: 'NV',
    folderTab: '📁 NOVARO',
    folderBg: '#5E1426',
    folderText: '#FFFFFF',
    badgeKicker: 'FINTECH · BUSINESS BANKING',
    title: 'A business bank that settles the day you sell',
    subtitle: 'Novaro: business banking for busy shop owners',
    category: 'Product Case Study',
    tagline: 'Product design · 7 days · with a brand identity designer',
    featured: true,
    buildDuration: '7 days · 30 Nov – 6 Dec 2026',
    year: '2026',
    role: 'Product designer (UI/UX)',
    clientOrOrg: 'Fictional client · design sprint',
    technologies: ['Figma', 'Design tokens', 'Prototyping'],
    mockupImage: '/assets/projects/videos/novaro-poster.webp',
    gallery: [
      { src: '/assets/projects/screens/novaro/welcome.webp', alt: "Welcome: “Banking for your business.”" },
      { src: '/assets/projects/screens/novaro/home.webp', alt: "Home: today’s takings and the hour they land, with the balance beneath" },
      { src: '/assets/projects/screens/novaro/home-swipe.webp', alt: "Home, swiped: settling today, by 4:00 pm" },
      { src: '/assets/projects/screens/novaro/recipient.webp', alt: "Send: recipient name confirmed by the bank before you type an amount" },
      { src: '/assets/projects/screens/novaro/amount.webp', alt: "Amount: the fee and free transfers left are shown up front" },
      { src: '/assets/projects/screens/novaro/review.webp', alt: "Review: everything checked before sliding to send" },
      { src: '/assets/projects/screens/novaro/sent.webp', alt: "Sent: a receipt that stays, with a reference and the new balance" },
      { src: '/assets/projects/screens/novaro/invoice.webp', alt: "Invoice: tracked after it is sent" },
      { src: '/assets/projects/screens/novaro/cards.webp', alt: "Cards" },
    ],
    video: clip('novaro', '#F2DFE2'),
    displayTitle: 'Novaro',
    displayCategory: 'Business Banking App',
    editorialSummary:
      'Leads with when today’s takings land, not just the balance, and is honest about fees and failed transfers.',
    myRoleTitle: 'Product designer (UI/UX)',
    shortDescription:
      'A week-long sprint for a fictional client: a business banking app a busy shop owner would use every day, in a market where five good apps are already on their phone.',
    problem:
      'PalmPay, OPay, Kuda, Moniepoint and Paystack are already on these phones, and they are well made. People do not leave a banking app because the dashboard is ugly. They leave the day money leaves their balance, never arrives, and no one will tell them where it is.',
    solution:
      'I spent the first day reading what people say when these apps go wrong, and found five failures I could document. Each became a screen: home leads with when today’s money lands, fees and limits show before you type an amount, KYC starts with BVN alone, and receipts and invoices keep their proof instead of vanishing with a toast.',
    constraints: ['Seven days', 'Brand identity arrived on day four, from a partner designer', 'Every empty, loading, error and success state drawn'],
    tradeoffs: [
      'Led the home screen with “settling today, lands by 4:00 pm” and moved the balance beneath it, inside the same card',
      'Showed the fee and the limit before the amount is typed, not as an error after',
    ],
    metrics: [
      { label: 'Screens', value: '33' },
      { label: 'Overlay states', value: '27' },
      { label: 'Prototype flows', value: '6' },
    ],
    deliverables: ['33 screens and 27 overlay states', '6 prototype flows', 'Token set and type ramp', 'Case study'],
    wireframeHighlights: ['Settlement-first home', 'Fees up front', 'Tiered KYC'],
    caseStudySections: [
      {
        title: 'Five failures I could document',
        subtitle: 'Research before pixels',
        content: [
          'Failed transfers that become your second job, homes that open on a balance but never on when money lands, fees that turn up after you tap send, KYC that asks for everything before you can trade, and proof that disappears with the toast. Each one is cited in the case study, and each one became a screen.',
        ],
      },
      {
        title: 'The bet',
        subtitle: 'Lead with when the money lands',
        content: [
          'A shop owner already knows roughly what is in the account. What they cannot find out anywhere is whether today’s ₦386,500 is spendable at 4pm or on Monday. That decides whether they restock tonight, so the hero answers it first.',
        ],
      },
      {
        title: 'Seven days, in order',
        content: [
          'Day 1 read the market. Day 2 listed every screen before drawing one. Day 3 wireframes and two visual directions. Day 4 the brand arrived and high fidelity began. Days 5–6 screens, states and the system. Day 7 the prototype, audited in code, and the presentation.',
        ],
      },
    ],
  },
  {
    id: 'orin-proj',
    slug: 'orin-ai',
    kind: 'Web app',
    monogram: 'OR',
    folderTab: '📁 ORIN AI',
    folderBg: '#E8742A',
    folderText: '#1E1915',
    badgeKicker: 'AI PRODUCT · WEB APP',
    title: 'Teaching a shop owner to trust an AI with her customers',
    subtitle: 'Orin AI: an AI agent that answers customers on WhatsApp',
    category: 'Product Case Study',
    tagline: 'Product design · 7 days · solo',
    featured: true,
    buildDuration: '7 days, solo',
    year: '2026',
    role: 'UI/UX and product design',
    clientOrOrg: 'Orin AI · fictional brief',
    technologies: ['Figma', 'Claude', 'Light & dark · WCAG AA'],
    mockupImage: '/assets/projects/videos/orin-poster.webp',
    gallery: [
      { src: '/assets/projects/screens/orin/connect-whatsapp.webp', alt: "Onboarding, step 1: connect WhatsApp" },
      { src: '/assets/projects/screens/orin/teach-orin.webp', alt: "Step 2: teach Orin your prices" },
      { src: '/assets/projects/screens/orin/go-live.webp', alt: "Step 3: test Orin yourself, then go live" },
      { src: '/assets/projects/screens/orin/inbox-handover.webp', alt: "Inbox: a chat Orin handed over, with the reason" },
      { src: '/assets/projects/screens/orin/inbox-replying.webp', alt: "Inbox: the team replying, Orin paused in this chat" },
      { src: '/assets/projects/screens/orin/inbox-handed-back.webp', alt: "Inbox: handed back, and Orin knows what was said" },
      { src: '/assets/projects/screens/orin/agent-setup.webp', alt: "Agent setup: rules in the owner’s own words" },
      { src: '/assets/projects/screens/orin/analytics.webp', alt: "Analytics: the week in one sentence" },
    ],
    video: clip('orin', '#F3E6D8'),
    displayTitle: 'Orin AI',
    displayCategory: 'AI Agent Web App',
    editorialSummary:
      'Set up an AI agent on WhatsApp in under five minutes, see exactly what it says, and take over any chat with one tap.',
    myRoleTitle: 'UI/UX and product design',
    shortDescription:
      'A web app for business owners to set up Orin, an AI agent that answers customers on WhatsApp, watch it work, and step in when it matters. Desktop and mobile, light and dark.',
    problem:
      'A shop owner loses sales at 11pm, but she still does not want a robot speaking for her. For a pharmacy, the nightmare is not a wrong price, it is dosage advice. And one interface has to serve a calm, non-technical owner and a team lead running six agents.',
    solution:
      'I designed four surfaces: a three-step onboarding, a shared inbox where Orin and the team work the same queue, an agent setup page written in the owner’s own words, and analytics that open with a sentence instead of a chart. Then a full light and dark theme and a clickable prototype of the whole loop.',
    constraints: [
      'A practice brief: Orin AI, Mama Tobi’s Pharmacy and everyone named are fictional',
      'The brief banned sparkles, glowing orbs, gradients and robot heads',
      'Every text pairing passes WCAG AA in light and dark',
    ],
    tradeoffs: [
      'Show the seam: every handover says, in a sentence, why Orin stepped back and which rule caused it',
      'One shared queue for Orin and the team instead of a bot console and a human console',
    ],
    metrics: [
      { label: 'Screens', value: '22' },
      { label: 'Setup', value: '< 5 min' },
      { label: 'Themes', value: 'Light + dark' },
    ],
    deliverables: ['Onboarding', 'Shared inbox', 'Agent setup', 'Analytics', 'Light and dark themes', 'Clickable prototype'],
    wireframeHighlights: ['Take over and hand back', 'Handover reasons'],
    caseStudySections: [
      {
        title: 'Sold on speed, bought on trust',
        content: [
          'A 14-day trial is not won by four-second replies. It is won the first time she watches Orin answer a customer correctly, and the first time she watches it refuse to answer and call her instead. So I designed for the second thing.',
        ],
        takeaways: ['Show the seam', 'Her shop, her rules', 'Her hand, not her desk'],
      },
      {
        title: 'One tap in, one tap out',
        content: [
          'Orange means a chat needs you, peach means Orin is on it, green means your team is replying, and each status also has its own icon and words. When the team hands a chat back, Orin picks up with what the pharmacist said already in its summary.',
        ],
      },
    ],
  },
  {
    id: 'maison-ozo-proj',
    slug: 'maison-ozo',
    kind: 'Website',
    monogram: 'MO',
    folderTab: '📁 MAISON OZO',
    folderBg: '#8A3B1E',
    folderText: '#FFFFFF',
    badgeKicker: 'E-COMMERCE · LUXURY FASHION',
    title: 'Selling a jacket that took fourteen days to weave',
    subtitle: 'Maison Ozo: a pre-order launch for a Lagos fashion house',
    category: 'Product Case Study',
    tagline: 'Product design · 7 days · COC2 design brief',
    featured: true,
    buildDuration: '7 days · 7 – 13 Dec 2026',
    year: '2026',
    role: 'Product designer (UI/UX)',
    clientOrOrg: 'Maison Ozo, Lagos · COC2 design brief',
    technologies: ['Figma', 'Responsive web', 'Prototyping'],
    mockupImage: '/assets/projects/videos/maison-ozo-poster.webp',
    gallery: [
      { src: '/assets/projects/screens/maison-ozo/home.webp', alt: "Home: the Terrain launch, with pieces dealt forward like a hand of cards" },
      { src: '/assets/projects/screens/maison-ozo/collection.webp', alt: "Collection: all of Terrain, with prices in the shopper’s currency" },
      { src: '/assets/projects/screens/maison-ozo/product.webp', alt: "Product: duties, delivery and arrival date sit right under the price" },
      { src: '/assets/projects/screens/maison-ozo/bag.webp', alt: "Bag: a pre-order and an in-stock piece share one bag, as two shipments" },
      { src: '/assets/projects/screens/maison-ozo/checkout.webp', alt: "Checkout: one charge for both shipments" },
      { src: '/assets/projects/screens/maison-ozo/confirmed.webp', alt: "Confirmed: one receipt, two arrival dates" },
    ],
    video: clip('maison-ozo', '#EDE1D3'),
    displayTitle: 'Maison Ozo',
    displayCategory: 'Luxury E-commerce Website',
    editorialSummary:
      'A storefront where a shopper in London or Lagos sees the craft, and the full price to her door, before she pays.',
    myRoleTitle: 'Product designer (UI/UX)',
    shortDescription:
      'The storefront for Terrain, twenty-four hand-woven aso-oke and adire pieces launching as a pre-order: home, collection, product, bag and checkout, on desktop and mobile, in naira, dollars and pounds.',
    problem:
      'The clothes were luxury; the shopping was not yet. I walked seven storefronts end to end, four Nigerian peers and three global benchmarks. None estimated duties before checkout, pre-order was a dead end, the craft story lived on the About page, and sold-out sizes still showed live buttons.',
    solution:
      'Every finding became a rule. The duties-paid price, in naira, dollars or pounds, sits on the product and in the bag. Pre-order and in-stock pieces share one bag: two shipments, one charge. Provenance lives on every product, with a page called The Cloth. Sold-out states are honest, and booking a fitting takes three steps.',
    constraints: ['Seven days', 'Palette and logo supplied by the brief', 'Desktop and mobile'],
    tradeoffs: [
      'Duties, delivery and the arrival date sit under the price, before the bag, not after the card is charged',
      'One bag, two shipments, one charge, instead of making shoppers empty the bag to pre-order',
    ],
    metrics: [
      { label: 'Screens', value: '29' },
      { label: 'Prototype flows', value: '4' },
      { label: 'Storefronts reviewed', value: '7' },
    ],
    deliverables: ['29 screens, desktop and mobile', '5 overlays and sheets', '4 prototype flows', 'Competitive review of 7 storefronts'],
    wireframeHighlights: ['Landed price on the product page', 'Split shipments in one bag'],
    caseStudySections: [
      {
        title: 'The question I tested every screen against',
        content: [
          'How might a shopper anywhere buy a $480 hand-woven jacket from Lagos with the same confidence as buying from The Row, while the site still feels like a quiet gallery of the cloth?',
        ],
      },
      {
        title: 'The difference, in one receipt',
        content: [
          'At a typical store, a London buyer sees £380 plus shipping “calculated at checkout” and duties “on delivery”, and the courier asks for the rest at her door. At Maison Ozo she sees £380 with free worldwide shipping, import duties included, and an arrival date. Nothing is collected at the door.',
        ],
      },
    ],
  },
  {
    id: 'cartflow-proj',
    slug: 'cartflow',
    kind: 'Mobile app',
    monogram: 'CF',
    folderTab: '📁 CARTFLOW',
    folderBg: '#3E9B47',
    folderText: '#FFFFFF',
    badgeKicker: 'E-COMMERCE · MOBILE',
    title: 'A simple grocery app, from browsing to checkout',
    subtitle: 'CartFlow: grocery shopping app',
    category: 'Product Case Study',
    tagline: 'Mobile UI design',
    featured: false,
    year: '2026',
    role: 'Product designer (UI/UX)',
    clientOrOrg: 'Personal project',
    technologies: ['Figma', 'Mobile UI'],
    mockupImage: '/assets/projects/videos/cartflow-poster.webp',
    gallery: [
      { src: '/assets/projects/screens/cartflow/home.webp', alt: "Home: search and shop by category" },
      { src: '/assets/projects/screens/cartflow/vegies.webp', alt: "Category: browsing produce" },
      { src: '/assets/projects/screens/cartflow/add-to-cart.webp', alt: "Product: details and add to cart" },
      { src: '/assets/projects/screens/cartflow/cart.webp', alt: "Cart: quantities and totals" },
      { src: '/assets/projects/screens/cartflow/checkout.webp', alt: "Checkout: address and payment on one screen" },
      { src: '/assets/projects/screens/cartflow/profile.webp', alt: "Profile: orders, details and addresses" },
    ],
    video: clip('cartflow', '#DFEFD9'),
    displayTitle: 'CartFlow',
    displayCategory: 'Grocery Shopping App',
    editorialSummary: 'Browse by category, add to cart and check out, with address and payment on one screen.',
    myRoleTitle: 'Product designer (UI/UX)',
    shortDescription:
      'A grocery shopping app covering the core flow: search and browse by category, product details, cart, checkout and profile.',
    problem: 'Grocery apps often bury the basics under promotions. CartFlow focuses on the shortest path from finding an item to paying for it.',
    solution:
      'A home screen with search and category chips, product pages with one clear “Add to cart”, a cart with quantity controls, and a checkout that shows delivery address, payment method and the total together.',
    metrics: [],
    deliverables: ['Home and category browsing', 'Product page', 'Cart and checkout', 'Profile'],
    wireframeHighlights: ['One-screen checkout'],
  },
  {
    id: 'forge-academy-proj',
    slug: 'forge-academy',
    kind: 'Website',
    monogram: 'FX',
    folderTab: '📁 FORGE ACADEMY',
    folderBg: '#0F766E',
    folderText: '#FFFFFF',
    badgeKicker: 'EDTECH · WEBSITE',
    title: 'Learn tech, build skills, create your future',
    subtitle: 'Forge Academy: website and enrolment',
    category: 'Product Case Study',
    tagline: 'Website design',
    featured: false,
    year: '2026',
    role: 'Founder & product designer',
    clientOrOrg: 'Forge Academy',
    technologies: ['Figma', 'Responsive web'],
    mockupImage: '/assets/projects/videos/forge-academy-poster.webp',
    gallery: [
      { src: '/assets/projects/screens/forge-academy/home.webp', alt: "Home: learn tech, build skills" },
      { src: '/assets/projects/screens/forge-academy/enrol-02.webp', alt: 'Enrolment, step 1: choose a programme' },
      { src: '/assets/projects/screens/forge-academy/enrol-03.webp', alt: 'Enrolment, step 3: referral code and the final price' },
    ],
    video: clip('forge-academy', '#DCEDEA'),
    displayTitle: 'Forge Academy',
    displayCategory: 'Edtech Website',
    editorialSummary: 'The website for my academy: four programmes and a three-step enrolment that shows the final price before you pay.',
    myRoleTitle: 'Founder & product designer',
    shortDescription:
      'A website for Forge Academy, where I teach live cohorts: the programmes, how it works, student stories and FAQs, plus an enrolment flow.',
    problem:
      'People choosing a tech course want to know what they will learn, how it works and what it costs, without a sales call.',
    solution:
      'The home page leads with the four programmes (UI/UX design, software engineering, data analytics, and AI & automation), then how it works, student stories and FAQs. Enrolment takes three quick steps: choose a programme, add your details, then a referral code and the final price.',
    metrics: [],
    deliverables: ['Home page', 'Programme cards', 'Three-step enrolment', 'Order summary'],
    wireframeHighlights: ['Final price shown before payment'],
  },
];

/** Order on the all-projects page. */
const ORDER = [
  'qualityhub', 'habita', 'orin-ai', 'novaro', 'maison-ozo', 'forge-ai', 'babasika', 'pocketa',
  'ventics-ai', 'carecell', 'forge-academy', 'vale', 'smartajo', 'quickbill', 'cartflow',
];

/** The six shown on the home page. */
export const FEATURED_SLUGS = ['qualityhub', 'habita', 'orin-ai', 'novaro', 'maison-ozo', 'forge-ai'];

export const PROJECTS: ProjectItem[] = [...ALL_PROJECTS].sort(
  (a, b) => (ORDER.indexOf(a.slug) + 1 || 99) - (ORDER.indexOf(b.slug) + 1 || 99),
);


export const BRICK_COMPANIES = [
  {
    name: 'EcoVest',
    role: 'Senior Product Designer',
    period: 'May 2026 — Now',
    color: '#23784F',
    textColor: '#FFFFFF',
    highlight: 'Designed Pocketa PFM app, Safe-to-Spend pacing engine & onboarding for 20k+ users.',
    tools: 'Figma, Design Systems, Mobile UI, FinTech Architecture',
  },
  {
    name: 'Forge Academy',
    role: 'Founder & Lead Instructor',
    period: 'Jun 2026 — Now',
    color: '#C2410C',
    textColor: '#FFFFFF',
    highlight: 'Founded community academy, mentored 10+ students through design systems & AI workflows.',
    tools: 'Curriculum Design, Figma, Community, AI Tools',
  },
  {
    name: 'Ventics AI',
    role: 'Founding Product Designer',
    period: 'Jan — Apr 2026',
    color: '#6C60AB',
    textColor: '#FFFFFF',
    highlight: 'Designed AI room transformer waitlist & editor UI, reaching 34.2% conversion.',
    tools: 'Next.js, Tailwind, Figma, Stable Diffusion Workflows',
  },
  {
    name: 'Wrix-Way Tech Hub',
    role: 'UI/UX Design Tutor',
    period: 'Apr — Jun 2026',
    color: '#2D5DEA',
    textColor: '#FFFFFF',
    highlight: 'Trained students on UI principles, wireframing, and Figma prototyping fundamentals.',
    tools: 'Figma, UX Research, Design Thinking',
  },
  {
    name: 'Pivot',
    role: 'Product Designer',
    period: 'Dec 2025 — Now',
    color: '#B45309',
    textColor: '#FFFFFF',
    highlight: 'Designing a cooperative recovery board game: safe-zone progression board and coping-strategy card decks.',
    tools: 'Therapeutic UX, Game Systems, Card & Board Design',
  },
  {
    name: 'Cowrywise',
    role: 'Campus Ambassador',
    period: 'Dec 2025 — Now',
    color: '#0C7770',
    textColor: '#FFFFFF',
    highlight: 'Championed financial literacy & fintech adoption across UNILAG campus community.',
    tools: 'FinTech Advocacy, Community Leadership',
  },
  {
    name: 'PlastiBuild',
    role: 'Product Design Intern',
    period: 'Oct — Dec 2025',
    color: '#C92A54',
    textColor: '#FFFFFF',
    highlight: 'Designed circular economy waste tracking & eco-rewards redemption experience.',
    tools: 'Figma, Mobile Prototypes, Sustainability UX',
  },
  {
    name: 'NAMSSN UNILAG',
    role: 'Assistant General Secretary',
    period: 'Aug 2026 — Now',
    color: '#334155',
    textColor: '#FFFFFF',
    highlight: 'Organized academic & tech empowerment initiatives for math & science students.',
    tools: 'Operations, Leadership, Mathematics',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-unilag',
    quote:
      'Owoade brings more than visual flair; he brings thoughtfulness, empathy, and a deep understanding of the user and the system. His work on QualityHub turned a complex complaint process into an accountable experience.',
    author: 'TEAM INNOVATEQAS',
    role: '1st Runner Up (14 teams)',
    company: 'UNILAG QAS & SERVICOM Innovation 2026',
  },
  {
    id: 'test-ventics',
    quote:
      'Working with Owoade was smooth from start to finish. He understands the brief deeply, iterates at lightning speed with AI tooling, and delivers work that actually converts—taking our waitlist conversion to 34.2%.',
    author: 'VENTICS AI FOUNDING TEAM',
    role: 'AI Interior Platform',
    company: 'Ventics AI Inc.',
  },
  {
    id: 'test-forge',
    quote:
      'Learning UI/UX design under Owoade at Forge Academy completely demystified Figma and design systems. Practical, no-fluff, and directly focused on real-world portfolio building.',
    author: 'COHORT 1 GRADUATE',
    role: 'Product Designer',
    company: 'Forge Academy Alumni',
  },
];

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  employmentType: string;
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'forge-academy',
    period: 'JUN 2026 – PRESENT',
    company: 'Forge Academy',
    role: 'Founder & Lead Instructor',
    employmentType: 'Founder / Hybrid',
    location: 'Lagos, Nigeria',
    description:
      'Founded a community-driven tech academy with live cohorts, mentorship, and real-world projects. Now in Cohort 2, with 10+ students trained in modern product design and AI tooling.',
    highlights: [
      'Designed the complete curriculum and lead live UI/UX Design cohorts',
      'Mentored 10+ students through portfolio development, design systems, and career readiness',
      'Oversee the academy’s product vision, operations, marketing, and community growth',
    ],
    skills: ['Curriculum Design', 'Mentorship', 'Design Systems', 'Product Strategy'],
  },
  {
    id: 'ecovest',
    period: 'MAY 2026 – PRESENT',
    company: 'EcoVest',
    role: 'Senior Product Designer',
    employmentType: 'Senior Designer',
    location: 'Remote',
    description:
      'Lead product design for Pocketa, a mobile-first budgeting and money-management product for students and young adults.',
    highlights: [
      'Defined the MVP and core journeys: budget creation, expense tracking, spending insights, and savings goals',
      'Run discovery and UX research into students’ financial behaviours to inform flows, IA, and high-fidelity UI',
      'Collaborate closely with founders and engineers on product strategy and feature prioritisation',
    ],
    skills: ['Mobile App Design', 'User Research', 'Fintech UX', 'Design Systems'],
  },
  {
    id: 'wrix-way',
    period: 'APR 2026 – JUN 2026',
    company: 'Wrix-Way Tech Hub',
    role: 'UI/UX Design Tutor',
    employmentType: 'Remote Tutor',
    location: 'Remote',
    description:
      'Taught UI/UX design fundamentals, user research, wireframing, prototyping, and Figma; developed comprehensive course materials and gave individual feedback.',
    highlights: [
      'Structured 8-week design thinking and Figma auto-layout modules',
      'Conducted 1-on-1 portfolio teardowns and design critique sessions',
    ],
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Teaching'],
  },
  {
    id: 'ventics-ai-exp',
    period: 'JAN 2026 – APR 2026',
    company: 'Ventics AI',
    role: 'Founding Product Designer',
    employmentType: 'Part-Time / Contract',
    location: 'Remote',
    description:
      'Led end-to-end design of an AI-powered interior design platform from concept to waitlist launch, including landing, onboarding, and conversion journey.',
    highlights: [
      'Designed flows, wireframes, high-fidelity UI and prototypes; established design system',
      'Worked directly with CEO, CTO and engineers; ran usability testing and competitor UX audits',
    ],
    skills: ['AI Product Design', 'Landing Page Conversion', 'Usability Audits'],
  },
  {
    id: 'pivot-exp',
    period: 'DEC 2025 – PRESENT',
    company: 'Pivot: The Resilience Game',
    role: 'Product Designer',
    employmentType: 'Contract',
    location: 'Remote',
    description:
      'Design a board game that guides drug addiction recovery, applying therapeutic UX principles, emotional accessibility, and supportive game mechanics.',
    highlights: [
      'Developed card progression logic and milestone safe-zone mechanics',
      'Created facilitator companion guide for addiction rehabilitation clinics',
    ],
    skills: ['Therapeutic UX', 'Game Systems', 'Emotional Accessibility'],
  },
  {
    id: 'cowrywise',
    period: 'DEC 2025 – PRESENT',
    company: 'Cowrywise',
    role: 'Campus & Community Ambassador',
    employmentType: 'Ambassador',
    location: 'University of Lagos / Remote',
    description:
      'Represent Cowrywise in university and tech communities, promoting personal finance literacy, savings discipline, and mutual fund investment products.',
    highlights: [
      'Organized financial literacy sessions for 200+ students',
      'Championed digital savings adoption across student groups',
    ],
    skills: ['Community Advocacy', 'Financial Literacy', 'Public Engagement'],
  },
  {
    id: 'plastibuild',
    period: 'OCT 2025 – DEC 2025',
    company: 'PlastiBuild Creative Solutions',
    role: 'Product Design Intern',
    employmentType: 'Internship',
    location: 'Lagos, Nigeria',
    description:
      'Led end-to-end design of a sustainability-focused digital platform connecting waste pickers, artisans, and eco-partners from discovery to high-fidelity Figma delivery.',
    highlights: [
      'Defined product vision, user journeys, and information architecture',
      'Ran field user research and prototype usability testing with local artisans',
    ],
    skills: ['Sustainability UX', 'Information Architecture', 'Field Research'],
  },
  {
    id: 'namssn-leadership',
    period: 'AUG 2026 – PRESENT',
    company: 'NAMSSN (UNILAG)',
    role: 'Assistant General Secretary',
    employmentType: 'Elected Leadership',
    location: 'University of Lagos',
    description:
      'Elected Assistant General Secretary for the National Association of Mathematics Students of Nigeria (UNILAG Chapter). Managing communications, student advocacy, and academic initiatives.',
    highlights: [
      'Representing hundreds of undergraduate mathematics students',
      'Bridging mathematical logic and computational problem solving',
    ],
    skills: ['Student Leadership', 'Governance', 'Communication'],
  },
];

export const EDUCATION_LIST = [
  {
    institution: 'University of Lagos',
    degree: 'B.Sc. Industrial Mathematics',
    period: 'Oct 2024 – Oct 2028 (expected)',
    note: 'Applying mathematical logic, statistics, and algorithms to system design.',
  },
];

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  /** Optional link to the credential or a scan of it, e.g. /assets/certificates/tid.webp */
  link?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  { title: 'UI/UX Professional Diploma', issuer: 'Product Design University', date: '2024' },
  { title: 'Elementary Certificate in UI/UX Design', issuer: 'Product Design University', date: '2024' },
  { title: 'Bootcamp for Designers', issuer: 'Rejoice', date: '2024' },
  { title: 'Certificate in Tech & Design Innovation', issuer: 'TID 5.0', date: '2024' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Product & Design',
    skills: [
      'Product Design & UI/UX',
      'User Research & Usability Testing',
      'Wireframing & Prototyping',
      'Design Systems & Tokens',
      'Web & App Design',
      'Information Architecture',
    ],
  },
  {
    title: 'AI-Assisted Engineering',
    skills: [
      'Google AI Studio Prototyping',
      'Prompt Engineering & PRDs',
      'Deployment with GitHub & Vercel',
      'Front-End Design Engineering',
      'Render & Web Hooks',
      'Rapid MVP Shipping',
    ],
  },
  {
    title: 'Tools & Leadership',
    skills: [
      'Figma & FigJam',
      'Adobe Creative Suite',
      'Whimsical',
      'Curriculum Design & Mentorship',
      'Public Speaking',
      'Fluent: English, Yoruba',
    ],
  },
];

export interface BookChapter {
  id: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  quote?: string;
  story: string;
  reflections: string[];
  eventOrContext?: string;
  year: string;
  location?: string;
  image: string;
  imageCaption: string;
  tags: string[];
  accentColor: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
}

export const BOOK_CHAPTERS: BookChapter[] = [
  {
    id: 'ch-01-builder',
    chapterNumber: 'Chapter 01',
    title: 'The Builder',
    subtitle: 'Translating concepts into living, working software',
    quote: 'A design only becomes real when people can touch it, test it, and use it.',
    story:
      'I don’t stop at mockups. I take Figma straight into React and live deployments, so every flow I design, from BabaSika’s micro-pensions to QualityHub’s escalations, is shaped by real constraints.',
    reflections: [
      'Design systems that carry from Figma into code',
      'Rapid prototyping with Google AI Studio',
    ],
    eventOrContext: 'Design Engineering & Builder',
    year: '2024 — Present',
    location: 'Lagos, Nigeria',
    image: '/assets/photos/portrait.webp',
    imageCaption: 'Opeyemi — Product Designer & Design Engineer bridging design systems, rapid AI velocity, and production code.',
    tags: ['Design Systems', 'React', 'Rapid MVP', 'Figma Tokens'],
    accentColor: '#3062F7',
    imagePosition: 'object-[center_12%]',
  },
  {
    id: 'ch-02-pitcher',
    chapterNumber: 'Chapter 02',
    title: 'The Pitcher',
    subtitle: 'Defending product decisions under the stage lights',
    quote: 'Some rooms teach you to think differently. When you have 3 minutes to pitch a 36-hour sprint, clarity is everything.',
    story:
      'Pitching on stage at TID 5.0 with my teammates. Across BuildVerse, UNILAG SERVICOM and Wetech, I’ve learned that three minutes in front of judges rewards clarity and conviction.',
    reflections: [
      'Pitched at 10+ hackathons',
      '1st Runner Up at UNILAG and Honourable Mention at BuildVerse',
    ],
    eventOrContext: 'TID 5.0 Hackathon Stage',
    year: '2026',
    location: 'UNILAG Main Auditorium · Lagos',
    image: '/assets/photos/stage-tid.webp',
    imageCaption: 'Pitching on stage at The Industry Discourse (TID 5.0) Hackathon · NEX FRONT, defending product architecture alongside teammates.',
    tags: ['TID 5.0 Hackathon', 'Hackathon Pitching', 'BuildVerse', 'Stage Defense'],
    accentColor: '#EE5828',
    imagePosition: 'object-center',
  },
  {
    id: 'ch-03-speaker',
    chapterNumber: 'Chapter 03',
    title: 'The Speaker',
    subtitle: 'Demystifying AI, product design, and modern tooling',
    quote: 'Sharing what you know doesn’t just help others—it forces you to articulate why your craft matters.',
    story:
      'I was an invited speaker at AfriAI’s UX Design Masterclass for Beginners, sharing the basics of intuitive, user-centred design for web and mobile.',
    reflections: [
      'Speaker at AfriAI’s UX masterclass',
      'Bringing maths-level rigour to UX intuition',
    ],
    eventOrContext: 'UX Design Masterclass · AfriAI',
    year: '2025 — 2026',
    location: 'AfriAI · Virtual & Lagos',
    image: '/assets/photos/speaker-afriai.webp',
    imageCaption: 'Invited speaker flyer for the UX Design Masterclass for Beginners · AfriAI: “Meet Our Speakers — Owoade Opeyemi (The UX Forger)”.',
    tags: ['Invited Speaker', 'AfriAI', 'Masterclass', 'UX Education'],
    accentColor: '#9B8AF5',
    imagePosition: 'object-[20%_40%]',
  },
  {
    id: 'ch-04-educator',
    chapterNumber: 'Chapter 04',
    title: 'The Educator',
    subtitle: 'Passing the torch to the next cohort of designers',
    quote: 'Watching a student go from struggling with auto-layout to shipping their first verified case study is the most rewarding part of this work.',
    story:
      'At Forge Academy I teach live UI/UX cohorts. My first 10+ students learned to frame real problems, build design systems and ship portfolios that aren’t templates.',
    reflections: [
      '10+ designers trained and mentored',
      'Hands-on portfolio reviews',
    ],
    eventOrContext: 'Design Systems & Stage Masterclass',
    year: '2026 — Present',
    location: 'Forge Academy · Hybrid',
    image: '/assets/photos/teaching.webp',
    imageCaption: 'On stage breaking down mobile UI architectures, health monitoring metrics, and design systems for aspiring creators.',
    tags: ['Mentorship', 'Design Cohorts', 'UI/UX Training', 'Education'],
    accentColor: '#2FA06A',
  },
  {
    id: 'ch-05-founder',
    chapterNumber: 'Chapter 05',
    title: 'The Founder',
    subtitle: 'Building Forge Academy from a vision into a community',
    quote: 'True design education should be accessible, practical, and grounded in real-world shipping.',
    story:
      'I started Forge Academy to be the place I wished I’d had: no fluff, real sprints, honest feedback. Every part of it, from curriculum to community, is built with intention.',
    reflections: [
      'Now running Cohort 2',
      'Growing a community of West African creators',
    ],
    eventOrContext: 'Forge Academy Founder',
    year: '2026 — Present',
    location: 'Lagos, Nigeria',
    image: '/assets/photos/founder.webp',
    imageCaption: 'Opeyemi — Founder of Forge Academy & The UX Forger, creating career-transforming learning environments for young builders.',
    tags: ['Founder', 'Community', 'Forge Academy', 'Leadership'],
    accentColor: '#F4BE24',
    imagePosition: 'object-[center_15%]',
  },
  {
    id: 'ch-06-beyond',
    chapterNumber: 'Chapter 06',
    title: 'Beyond the Screen',
    subtitle: 'Patience in the kitchen, strategy at the board',
    quote: 'Great products need balance. Stepping away from the keyboard makes the work sharper.',
    story:
      'Off the keyboard I cook, play strategy games and get lost in late-night conversations about why people do what they do. All three make me a better designer.',
    reflections: [
      'Treating recipes like design iterations',
      'Games as a study in incentives and systems',
    ],
    eventOrContext: 'Culinary Craft · Off-Screen Rituals',
    year: 'Ongoing',
    location: 'Lagos, Nigeria',
    image: '/assets/photos/cooking-strip.webp',
    imagePosition: 'object-center',
    imageCaption: 'Iterative seasoning balances off-screen — from fresh chopped prep and slow-simmered sauce to plated spaghetti.',
    tags: ['Culinary Craft', 'Mechanics', 'Philosophy', 'Creative Balance'],
    accentColor: '#EE5828',
  },
  {
    id: 'ch-07-milestones',
    chapterNumber: 'Chapter 07',
    title: 'Milestones & Beyond',
    subtitle: 'Looking back at the markers, looking forward to the future',
    quote: 'The standard isn’t where you started—it’s how relentlessly you refine.',
    story:
      'From Industrial Mathematics at UNILAG to competition stages and founding Forge Academy, each milestone is proof of steady iteration. Next: products that reach millions.',
    reflections: [
      'B.Sc. Industrial Mathematics, UNILAG (2024–2028)',
      'Growing Forge Academy to 100+ creators',
    ],
    eventOrContext: 'UNILAG QAS & SERVICOM 2026 Stage',
    year: '2024 — Future',
    location: 'Global Reach',
    image: '/assets/photos/qas-stage.webp',
    imageCaption: 'On stage with Vice-Chancellor Prof. Folasade Ogunsola at UNILAG Quality Assurance & SERVICOM Unit 2026 International Customer Service Week — 1st Runner Up (14 teams).',
    tags: ['Academic Journey', 'UNILAG', 'Vision', 'Growth'],
    accentColor: '#141618',
  },
];

export interface BeyondWorkItem {
  id: string;
  emoji: string;
  title: string;
  tagline: string;
  description: string;
  color: string;
  bgTint: string;
  borderColor: string;
  photo?: { src: string; alt: string };
}

export const BEYOND_WORK_ITEMS: BeyondWorkItem[] = [
  {
    id: 'cooking',
    emoji: '🍳',
    title: 'Culinary Craft & Cooking',
    tagline: 'Treating recipes like iterative design sprints',
    description:
      'Cooking is my favorite creative outlet off-screen. Balancing spices, timing heat, and plating a dish requires the exact same patience, sensory empathy, and iterative taste as refining micro-interactions.',
    color: '#EE5828',
    bgTint: 'rgba(238, 88, 40, 0.06)',
    borderColor: 'rgba(238, 88, 40, 0.25)',
    photo: { src: '/assets/photos/cooking.webp', alt: 'Chopped onions and carrots, a simmering sauce, and the finished spaghetti' },
  },
  {
    id: 'gaming',
    emoji: '🎮',
    title: 'Gaming & System Strategy',
    tagline: 'Deconstructing game mechanics & feedback loops',
    description:
      'From cooperative board games to tactical video games, I love dissecting progression trees, player incentives, and feedback loops. It directly influenced my work on the Pivot therapeutic recovery game.',
    color: '#3062F7',
    bgTint: 'rgba(48, 98, 247, 0.06)',
    borderColor: 'rgba(48, 98, 247, 0.25)',
    photo: { src: '/assets/photos/gaming.webp', alt: 'Holding a PlayStation controller in front of a racing game on a laptop' },
  },
  {
    id: 'conversations',
    emoji: '💬',
    title: 'Late-Night Deep Talks',
    tagline: 'Exploring psychology, mental models & ideas',
    description:
      'I thrive on thoughtful conversations about human behavior, why people use certain tools, and where technology is taking society. The best product insights often begin in unstructured debates with friends.',
    color: '#9B8AF5',
    bgTint: 'rgba(155, 138, 245, 0.06)',
    borderColor: 'rgba(155, 138, 245, 0.25)',
  },
  {
    id: 'community',
    emoji: '🤝',
    title: 'Meeting People & Community',
    tagline: 'Connecting with ambitious builders & creators',
    description:
      'Whether mentoring aspiring designers at Forge Academy or brainstorming with founders at hackathons, I love connecting with curious, driven individuals who want to build meaningful things.',
    color: '#2FA06A',
    bgTint: 'rgba(47, 160, 106, 0.06)',
    borderColor: 'rgba(47, 160, 106, 0.25)',
  },
];

