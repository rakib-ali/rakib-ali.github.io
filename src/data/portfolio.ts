export interface SkillCategory {
  title: string;
  description: string;
  items: { name: string; highlighted?: boolean }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  clientOrDomain: string;
  period: string;
  role: string;
  impactMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  previewLines: string[];
  githubUrl?: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  locationOrNote: string;
  summary: string;
  bullets: string[];
  type: 'work' | 'education';
}

export const PORTFOLIO_DATA = {
  brand: {
    shortName: 'Rakib.',
    watermarkName: 'RAKIB.',
    fullName: 'Rakib Ali Middya',
    roleTitle: 'Software Development Engineer',
    heroTopLine: 'SOFTWARE',
    heroBottomLine: 'ENGINEER',
    heroCornerTag: '{{ BACKEND & AI WORKFLOW AUTOMATION }}',
    year: '2026',
    tagline: 'Backend Engineer & Workflow Architect.',
    currentOrg: 'Tekclan Software Solutions',
    currentProject: 'DFMR, Cyprus',
    locationBadge: 'India',
    aboutPitch:
      'I build Django based backend systems, automated business rule engines, integrated AI, and SQL-optimized operational platforms—taking complex workflows from schema design to production.',
    portraitSrc: './IMG_20261129_001103.png',
    portraitFallbackSrc: './IMG_20261129_001103.png',
    footerCharacterSrc: './footer-center-char.png',
    resumePdfUrl: './Rakib_Ali_Middya_Resume.pdf',
  },
  contact: {
    email: 'imailrakibali@gmail.com',
    phone: '+91-8507141323',
    location: 'India',
    headline: "Let's talk.",
    subtext:
      "Whether it's a backend or AI engineering role , workflow architecture, or a technical chat — my inbox is open.",
    socials: [
      { label: 'GitHub', href: 'https://github.com/rakib-ali', icon: 'github' as const },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakibalimiddya', icon: 'linkedin' as const },
      { label: 'Email', href: 'mailto:imailrakibali@gmail.com', icon: 'mail' as const },
      { label: 'Phone', href: 'tel:+918507141323', icon: 'phone' as const },
    ],
  },
  summary:
    'Software Engineer with 4+ years of experience building backend or AI systems, automated workflow engines, and data processing services using Python and SQL. Experienced in taking projects from initial requirements through production release, designing database schemas, and optimizing queries for operational dashboards. Strong foundational background in Data Structures & Algorithms, Object-Oriented Programming, and Machine Learning.',
  certifications: ['Decisions', 'Decisions Business Analyst'],
  languages: ['English', 'Hindi', 'Bengali'],
  skillCategories: [
    {
      title: 'Backend & Systems',
      description: 'Workflow Engines, REST APIs, Business Logic & Task Scheduling.',
      items: [
        { name: 'Django', highlighted: true },
        { name: 'REST APIs', highlighted: true },
        { name: 'Business Rule Engines' },
        { name: 'Task Scheduling' },
        { name: 'Process Automation' },
        { name: 'Decisions BPM', highlighted: true },
      ],
    },
    {
      title: 'Languages & Databases',
      description: 'Data Processing Services, Schema Design & Query Optimization.',
      items: [
        { name: 'Python', highlighted: true },
        { name: 'SQL', highlighted: true },
        { name: 'MySQL', highlighted: true },
        { name: 'Schema Design' },
        { name: 'Query Optimization' },
        { name: 'Indexing' },
        { name: 'JavaScript' },
      ],
    },
    {
      title: 'Frontend, Tools & Core',
      description: 'Operational Dashboards, Responsive UI & CS Foundations.',
      items: [
        { name: 'React.js', highlighted: true },
        { name: 'jQuery' },
        { name: 'Bootstrap' },
        { name: 'HTML/CSS' },
        { name: 'Git', highlighted: true },
        { name: 'DSA & OOP' },
        { name: 'System Architecture' },
        { name: 'Reporting Dashboards' },
      ],
    },
  ] satisfies SkillCategory[],
  projects: [
    {
      id: 'dfmr-cyprus',
      title: 'DFMR Permit Engine',
      subtitle: 'Gov Lifecycle Platform',
      clientOrDomain: 'DFMR, Cyprus • Tekclan',
      period: 'Oct 2024 – Present',
      role: 'Software Engineer & 4-Member Pod Lead',
      impactMetric: '25% faster operational turnaround',
      summary:
        'Full-lifecycle Django platform managing professional fishing permit applications and renewals for a European government client.',
      highlights: [
        'Built a Django-based platform managing end-to-end permit applications, validations, and renewals.',
        'Converted regulatory policies into automated backend business rule logic, cutting turnaround time by 25%.',
        'Designed and indexed relational schemas and optimized SQL queries for real-time tracking dashboards.',
        'Led a 4-member engineering pod across task breakdowns, code reviews, and milestone releases.',
      ],
      stack: ['Python', 'Django', 'MySQL', 'SQL Optimization', 'REST APIs', 'Rule Engine'],
      previewLines: ['def evaluate_permit_rules(app):', '  turnaround: -25%', '  pod_size: 4 engineers'],
    },
    {
      id: 'macquarie-recovery',
      title: 'Fund Allocation Router',
      subtitle: 'Multi-tier capital engine',
      clientOrDomain: 'Macquarie • Tekclan',
      period: 'Oct 2023 – Oct 2024',
      role: 'Software Engineer',
      impactMetric: '+10% delivery success rate',
      summary:
        'Backend fund-allocation routing service automating capital distribution across multi-tier account hierarchies.',
      highlights: [
        'Engineered automated rule logic to route capital distribution across multi-tier account structures.',
        'Created reusable business rules, form handlers, and database models to streamline cross-departmental maintenance.',
        'Partnered with operations and systems analysts to refine architecture, lifting delivery success by 10%.',
      ],
      stack: ['Python', 'Decisions BPM', 'SQL', 'Database Models', 'Business Rules'],
      previewLines: ['route_capital(tier_accounts):', '  delivery_rate: +10%', '  reusable_rules: True'],
    },
    {
      id: 'ops-activity-scheduler',
      title: 'AutoTask Scheduler',
      subtitle: 'Recurring job automation',
      clientOrDomain: 'Operational Activity Mgmt • Tekclan',
      period: 'Oct 2022 – Sep 2023',
      role: 'Associate Software Engineer',
      impactMetric: 'Zero manual tracking sheets',
      summary:
        'Automated background task generator triggering recurring daily, monthly, and quarterly operational jobs.',
      highlights: [
        'Implemented an automated background task generator for daily, monthly, and quarterly operational schedules.',
        'Wrote Python services and SQL routines replacing error-prone manual departmental spreadsheets.',
        'Monitored production application logs, diagnosed root causes, and shipped rapid fixes to uphold uptime.',
      ],
      stack: ['Python', 'SQL Routines', 'Task Scheduling', 'Process Automation', 'Log Monitoring'],
      previewLines: ['schedule.every(day|month|qtr)', '  legacy_sheets: replaced', '  prod_uptime: active'],
    },
    {
      id: 'eventgear-ui',
      title: 'EventGear Rental UI',
      subtitle: 'Responsive React platform',
      clientOrDomain: 'Event Equipment Rental • HS Developer',
      period: 'Dec 2020 – Jan 2022',
      role: 'Front-End Developer',
      impactMetric: 'Cross-browser AJAX/REST UI',
      summary:
        'Responsive event equipment rental interface built with React.js, JavaScript, and Bootstrap integrated over REST APIs.',
      highlights: [
        'Built responsive user interfaces for an event equipment rental platform using React.js and JavaScript.',
        'Connected UI views with backend databases via asynchronous AJAX calls and REST endpoints.',
        'Collaborated with product designers to deliver clean, cross-browser compatible Bootstrap layouts.',
      ],
      stack: ['React.js', 'JavaScript', 'Bootstrap', 'REST Endpoints', 'AJAX', 'HTML/CSS'],
      previewLines: ['<EquipmentCatalog />', '  fetch("/api/rentals")', '  responsive: Bootstrap'],
    },
  ] satisfies ProjectItem[],
  timeline: [
    {
      id: 'exp-dfmr',
      period: 'Oct 2024 – Present',
      title: 'Software Engineer',
      organization: 'Tekclan Software Solutions',
      locationOrNote: 'DFMR, Cyprus • Pod Lead',
      summary:
        'Leading a 4-member pod building a Django permit lifecycle platform with automated regulatory rules (-25% turnaround) and SQL dashboards.',
      bullets: [
        'Django full-lifecycle platform for European government fishing permits & renewals',
        'Regulatory business rule engine improving turnaround time by 25%',
        'Relational schema design & SQL query optimization for real-time reporting',
      ],
      type: 'work',
    },
    {
      id: 'exp-macquarie',
      period: 'Oct 2023 – Oct 2024',
      title: 'Software Engineer',
      organization: 'Tekclan Software Solutions',
      locationOrNote: 'Streamline Recovery (Macquarie)',
      summary:
        'Built a multi-tier fund-allocation routing backend and reusable rule components, boosting delivery success rate by 10%.',
      bullets: [
        'Automated capital distribution across multi-tier account structures',
        'Reusable business rules, form handlers, and database models',
        'Refined architecture with analysts, increasing delivery success by 10%',
      ],
      type: 'work',
    },
    {
      id: 'exp-ops',
      period: 'Oct 2022 – Sep 2023',
      title: 'Associate Software Engineer',
      organization: 'Tekclan Software Solutions',
      locationOrNote: 'Operational Activity Mgmt',
      summary:
        'Engineered daily/monthly/quarterly background task automation and Python/SQL routines replacing manual spreadsheets.',
      bullets: [
        'Automated recurring job generator (daily, monthly, quarterly)',
        'Python services & SQL routines replacing departmental spreadsheets',
        'Production log monitoring, root-cause debugging, and uptime fixes',
      ],
      type: 'work',
    },
    {
      id: 'exp-hs',
      period: 'Dec 2020 – Jan 2022',
      title: 'Front-End Developer',
      organization: 'HS Developer',
      locationOrNote: 'Event Equipment Rental',
      summary:
        'Built responsive React.js & Bootstrap UIs integrated with backend databases through asynchronous AJAX and REST APIs.',
      bullets: [
        'Responsive event equipment rental UI with React.js and JavaScript',
        'Asynchronous AJAX & REST integration with backend databases',
        'Cross-browser compatible layouts using Bootstrap',
      ],
      type: 'work',
    },
    {
      id: 'edu-btech',
      period: 'Aug 2016 – Aug 2020',
      title: 'B.Tech in Computer Science',
      organization: 'GITA',
      locationOrNote: 'SCE Registration Eligible',
      summary:
        'Coursework in DSA, AI, Machine Learning, and DBMS. Certified in Decisions & Decisions Business Analyst.',
      bullets: [
        'Gandhi Institute for Technological Advancements (B.Tech CS)',
        'Certifications: Decisions, Decisions Business Analyst',
        'Languages: English, Hindi, Bengali',
      ],
      type: 'education',
    },
  ] satisfies TimelineMilestone[],
  footerNav: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certifications', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const AI_QUICK_PROMPTS = [
  'Summarize Rakib’s experience',
  'Tell me about DFMR Cyprus',
  'Is he open to relocation?',
  'What is his core tech stack?',
];

export function answerRecruiterQuestion(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return "Ask me anything about Rakib's Django backend work, SQL optimization, Macquarie/Cyprus projects, certifications, or KSA relocation availability.";
  }

  if (q.includes('ksa') || q.includes('saudi') || q.includes('relocat') || q.includes('sce') || q.includes('location') || q.includes('visa')) {
    return 'Rakib is currently based in India, is **ready to relocate to KSA (Saudi Arabia)**, and holds a **B.Tech in Computer Science (SCE Registration Eligible)**.';
  }

  if (q.includes('dfmr') || q.includes('cyprus') || q.includes('fishing') || q.includes('permit') || q.includes('pod') || q.includes('lead') || q.includes('current')) {
    return 'Since **Oct 2024**, Rakib has been leading a **4-member engineering pod** on the **DFMR Cyprus License Application Management** platform at Tekclan. He built the Django lifecycle platform, automated regulatory business rules (**25% faster turnaround**), and optimized MySQL schemas & queries for real-time dashboards.';
  }

  if (q.includes('macquarie') || q.includes('fund') || q.includes('allocat') || q.includes('recovery')) {
    return 'For **Streamline Recovery Operations (Macquarie)** (Oct 2023 – Oct 2024), Rakib built a backend **fund-allocation routing service** using automated rule logic across multi-tier account structures, increasing delivery success rate by **10%**.';
  }

  if (q.includes('schedul') || q.includes('task') || q.includes('spreadsheet') || q.includes('associate') || q.includes('ops')) {
    return 'As an Associate Software Engineer (Oct 2022 – Sep 2023), Rakib implemented an **automated background task generator** for daily, monthly, and quarterly jobs, wrote Python/SQL routines replacing manual spreadsheets, and handled production log debugging.';
  }

  if (q.includes('front') || q.includes('react') || q.includes('hs developer') || q.includes('rental') || q.includes('bootstrap')) {
    return 'Before Tekclan, Rakib worked as a **Front-End Developer at HS Developer** (Dec 2020 – Jan 2022), building responsive UIs for an event equipment rental platform with **React.js, JavaScript, Bootstrap, AJAX, and REST endpoints**.';
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('python') || q.includes('django') || q.includes('sql')) {
    return 'Rakib’s core stack centers on **Python, Django, SQL/MySQL** (schema design, indexing, query optimization), **REST APIs, Business Rule Engines, Task Scheduling, Decisions BPM**, and frontend skills in **React.js, JavaScript, jQuery, and Bootstrap**.';
  }

  if (q.includes('cert') || q.includes('edu') || q.includes('degree') || q.includes('btech') || q.includes('college') || q.includes('lang')) {
    return 'Rakib holds a **B.Tech in Computer Science** from Gandhi Institute for Technological Advancements (2016–2020, SCE Eligible), certifications in **Decisions** and **Decisions Business Analyst**, and speaks **English, Hindi, and Bengali**.';
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('reach')) {
    return 'You can reach Rakib directly at **imailrakibali@gmail.com** or **+91-8507141323**, or use the **Let’s talk** form just above the footer.';
  }

  return 'Rakib Ali Middya is a **Software Development Engineer with 4+ years of experience** in Python, Django, SQL, and workflow automation—leading a 4-member pod on a European government platform (25% turnaround gain) and previously delivering fintech routing at Macquarie (+10% delivery success). Ask about a specific project, tech stack!';
}
