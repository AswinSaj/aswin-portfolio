export interface PortfolioApp {
  id: 'works' | 'about' | 'photos' | 'maps' | 'contact' | 'library' | 'notes';
  label: string;
  description: string;
  badge?: number;
}

export const PORTFOLIO_APPS: PortfolioApp[] = [
  {
    id: 'works',
    label: 'Works',
    description: 'Work experience at Ernyg, Automote, Infosys & featured projects.',
  },
  {
    id: 'about',
    label: 'About',
    description: 'MSc graduate profile, education, and technical skills.',
  },
  {
    id: 'photos',
    label: 'Photos',
    description: 'Hobbies, travel, food and memories.',
  },
  {
    id: 'maps',
    label: 'Maps',
    description: 'Leicester, UK & Kerala, India — study and work bases.',
  },
  {
    id: 'contact',
    label: 'Contact',
    description: 'Email, phone, and LinkedIn details.',
  },
  {
    id: 'library',
    label: 'Library',
    description: 'Certifications, DataCamp AI Engineering & technical stack.',
  },
  {
    id: 'notes',
    label: 'Notes',
    description: 'AI-assisted workflows, automation & engineering notes.',
  },
];

export const DESKTOP_DOCK_IDS: PortfolioApp['id'][] = [
  'about',
  'works',
  'photos',
  'maps',
  'contact',
];

export const TABLET_DOCK_IDS: PortfolioApp['id'][] = [
  'works',
  'about',
  'photos',
  'contact',
];

export const MOBILE_DOCK_IDS: PortfolioApp['id'][] = [
  'works',
  'about',
  'photos',
  'contact',
];

export const PROFILE_DATA = {
  name: 'Aswin Sajan',
  tagline: 'Graduate Software Engineer | React, TypeScript & AI',
  availability: 'Open to graduate roles',
  avatar: '/assets/profile/prof.jpeg',
};

export const CV_PDF_URL = '/assets/about/aswin_developer.pdf';
export const CV_DOWNLOAD_FILENAME = 'Aswin_Sajan_CV.pdf';
export const WORKS_LIVE_URL = 'https://aswins-portfolio.vercel.app/';

export interface MemoryItem {
  src: string;
  title: string;
  location: string;
  category: 'Travel' | 'Food' | 'Hobbies';
}

export const MEMORIES_DATA: MemoryItem[] = [
  {
    src: '/src/assets/images/memory_paris_travel_1796579918130.jpg',
    title: 'Sunset over Paris',
    location: 'Paris, France',
    category: 'Travel',
  },
  {
    src: '/src/assets/images/memory_mountain_hike_1796579918305.jpg',
    title: 'Alpine Ridge Trail',
    location: 'Zermatt, Switzerland',
    category: 'Hobbies',
  },
  {
    src: '/src/assets/images/memory_ramen_food_1796579918296.jpg',
    title: 'Tonkotsu Ramen',
    location: 'London, UK',
    category: 'Food',
  },
  {
    src: '/src/assets/images/yellow_poppy_field_1796578692269.jpg',
    title: 'Coastal Poppy Meadow',
    location: 'Big Sur, California',
    category: 'Travel',
  },
];

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
  accent: string;
  bg: string;
}

export const CALENDAR_MILESTONES: MilestoneItem[] = [
  {
    year: '2025–26',
    title: 'MSc Leicester · DataScrim',
    detail: '69.44% Merit · Uniworx Project',
    accent: '#9B51E0',
    bg: '#EFE3FF',
  },
  {
    year: '2024–25',
    title: 'Ernyg · Co-Founder',
    detail: 'Full-Stack · 5+ Client Apps',
    accent: '#2B8AE2',
    bg: '#DCEEFF',
  },
  {
    year: '2021–24',
    title: 'Infosys & Automote',
    detail: 'QA Testing & n8n Automations',
    accent: '#34C759',
    bg: '#D4F8D4',
  },
];

export const EXPLORING_TOPICS = [
  {
    title: 'AI Engineering (DataCamp)',
    subtitle: 'LLM APIs, OpenRouter & AI-assisted development workflows',
    tag: 'Learning',
  },
  {
    title: 'DataScrim · Esports Analytics',
    subtitle: 'Next.js, Supabase RLS, Recharts & Grafana k6 load testing',
    tag: 'Project',
  },
  {
    title: 'AI-Assisted Dev Workflows',
    subtitle: 'Cursor, Copilot, Antigravity & Claude Code for delivery & debugging',
    tag: 'Tooling',
  },
];

export const APP_RICH_CONTENT: Record<
  PortfolioApp['id'],
  {
    heading: string;
    items: Array<{ title: string; meta: string; body: string }>;
  }
> = {
  works: {
    heading: 'Work Experience & Projects',
    items: [
      {
        title: 'Ernyg — Co-Founder & Full-Stack Developer',
        meta: 'Nov 2024 – Aug 2025 · India',
        body: 'Led frontend and UI development across 5+ client projects using React, Node.js, and TypeScript. Implemented secure user management and role-based admin access control, reducing manual administrative effort by ~30%.',
      },
      {
        title: 'Automote — Automation & Frontend Developer',
        meta: 'May 2023 – Sep 2024 · India',
        body: 'Designed end-to-end workflow automations with n8n, Zapier, Airtable, and HTTP webhooks. Built a centralised React monitoring dashboard saving internal teams 10+ hours/week in manual auditing and maintained third-party API integrations.',
      },
      {
        title: 'Infosys — Senior System Associate',
        meta: 'Aug 2021 – Apr 2023 · India',
        body: 'Cut deployment bug rates by 15% through web application integration testing prior to staging releases. Tracked 120+ critical production bugs in Jira within a 15-person Agile/Scrum global delivery team, meeting 100% of milestones.',
      },
      {
        title: 'DataScrim — Esports Maths & Analytics Platform',
        meta: 'MSc Project with Uniworx · Leicester, UK',
        body: 'Built an end-to-end TypeScript/Next.js platform with PostgreSQL/Supabase (RLS & role protection), Google OAuth 2.0, Google Drive/Sheets APIs, OpenRouter LLM quiz generation, and Recharts. Validated 35+ concurrent users (<500ms p95, 0% failures) with Grafana k6 and Jest.',
      },
      {
        title: 'Aoek (Association of Engineers Kerala)',
        meta: 'Full Stack Development · 2025 · India',
        body: 'Developed a cross-platform web and mobile app serving 2,500+ active members with JWT-based user management and RBAC. Led a zero-downtime migration of 15,000+ historical records from legacy MySQL to Neon PostgreSQL with 100% data integrity.',
      },
      {
        title: 'Sarath Menon Films — Director Portfolio',
        meta: 'Full Stack Development · 2024 · India',
        body: 'Partnered with a developer to build a high-performance film director portfolio using Next.js and Tailwind CSS, cutting page load times by 40% via image optimization and SSR.',
      },
    ],
  },
  about: {
    heading: 'Profile, Education & Core Skills',
    items: [
      {
        title: 'Summary — Graduate Software Engineer',
        meta: 'Leicester, UK · Expected Jan 2027',
        body: 'Pursuing MSc in Advanced Computer Science at the University of Leicester, backed by 2 years of testing and automation experience at Infosys Limited and 1+ year co-founding and developing at Ernyg.',
      },
      {
        title: 'University of Leicester — MSc in Advanced Computer Science',
        meta: '2025 – 2026 · 69.44% (Merit Class)',
        body: 'Leicester, UK. Delivered the live DataScrim esports data analytics dissertation client project with Uniworx.',
      },
      {
        title: 'Don Bosco College — Bachelors in Computer Application',
        meta: '2018 – 2021 · Upper Second-Class (2:1)',
        body: 'Kerala, India. Built core foundations in programming, databases, and web application development.',
      },
      {
        title: 'Technical Stack',
        meta: 'Full-Stack · Databases · Cloud & QA',
        body: 'JavaScript, TypeScript, Python, React, Redux, Next.js, Node.js, Express, FastAPI, MySQL, PostgreSQL, MongoDB, GraphQL, AWS (S3, EC2), Docker, CI/CD, Selenium WebDriver, Jest, Postman, and Jira.',
      },
    ],
  },
  photos: {
    heading: 'Hobbies, Travel, Food & Memories',
    items: MEMORIES_DATA.map((m) => ({
      title: m.title,
      meta: `${m.category} · ${m.location}`,
      body: 'Captured from personal travels, alpine hikes, and food adventures.',
    })),
  },
  maps: {
    heading: 'Locations — Study, Work & Delivery',
    items: [
      {
        title: 'Leicester, UK',
        meta: '2025 – Present · University of Leicester',
        body: 'MSc studies in Advanced Computer Science / Software Engineering and live client delivery for Uniworx (DataScrim).',
      },
      {
        title: 'Kerala, India',
        meta: '2018 – 2025 · Don Bosco College & Aoek',
        body: 'Completed BCA (Upper Second-Class 2:1) and built the Association of Engineers Kerala platform for 2,500+ members.',
      },
      {
        title: 'India · Global Delivery & Agency Work',
        meta: '2021 – 2025 · Infosys, Automote & Ernyg',
        body: 'Delivered enterprise QA across international time zones at Infosys, workflow automation at Automote, and 5+ client web apps at Ernyg.',
      },
    ],
  },
  contact: {
    heading: 'Contact & Profiles',
    items: [
      {
        title: 'Email',
        meta: 'aswinsdavid@gmail.com',
        body: 'Best way to reach me for graduate software engineering programmes, full-stack roles, and technical collaborations.',
      },
      {
        title: 'Phone',
        meta: '+44 7352681443',
        body: 'UK mobile number for interviews and recruiter outreach.',
      },
      {
        title: 'LinkedIn',
        meta: 'Aswin Sajan · LinkedIn',
        body: 'Connect for full experience history at Ernyg, Automote, and Infosys.',
      },
      {
        title: 'Languages & Availability',
        meta: 'English (Fluent) · Leicester, UK',
        body: 'Open to graduate software engineering roles across the UK.',
      },
    ],
  },
  library: {
    heading: 'Certifications, Courses & Technical Depth',
    items: [
      {
        title: 'AI Engineering (In Progress)',
        meta: 'Certification · DataCamp',
        body: 'Expanding practical AI engineering skills alongside LLM API integration and context-aware quiz generation.',
      },
      {
        title: 'Global Agile Developer Certificate',
        meta: 'Certification · Infosys',
        body: 'Agile/Scrum delivery across a 15-person global team, Jira defect tracking (120+ production bugs), and staging QA.',
      },
      {
        title: 'Fundamentals of Digital Marketing',
        meta: 'Certification · Google',
        body: 'Foundational digital product positioning, analytics, and performance awareness.',
      },
      {
        title: 'Cloud, DevOps & Testing Toolkit',
        meta: 'AWS · Docker · k6 · Jest',
        body: 'AWS (S3, EC2), Docker, Linux, Git, CI/CD pipelines, Grafana k6 load testing, Selenium WebDriver, Postman, and ServiceNow.',
      },
    ],
  },
  notes: {
    heading: 'Engineering Workflows & Current Focus',
    items: [
      {
        title: 'AI-Assisted Development Workflows',
        meta: 'Cursor · Copilot · Antigravity · Claude Code',
        body: 'Using modern AI coding assistants and IDEs for rapid code generation, review, and debugging while validating correctness with unit and load tests.',
      },
      {
        title: 'Automation & Observability',
        meta: 'n8n · Zapier · React Dashboards',
        body: 'Replacing repetitive manual auditing with webhook-driven automations and real-time React monitoring dashboards.',
      },
      {
        title: 'Zero-Downtime Data Migrations & Security',
        meta: 'MySQL → Neon PostgreSQL · Supabase RLS',
        body: 'Experience migrating 15,000+ records with 100% integrity and enforcing multi-role access control via JWT and Row-Level Security.',
      },
    ],
  },
};
