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
    description: 'Projects, GitHub, experience and technical work.',
  },
  {
    id: 'about',
    label: 'About',
    description: 'Profile, education, skills and CV.',
  },
  {
    id: 'photos',
    label: 'Photos',
    description: 'Hobbies, travel, food and memories.',
  },
  {
    id: 'maps',
    label: 'Maps',
    description: 'Places lived, studied and travelled.',
  },
  {
    id: 'contact',
    label: 'Contact',
    description: 'Email, LinkedIn and social links.',
  },
  {
    id: 'library',
    label: 'Library',
    description: "Books, research and things I'm learning.",
  },
  {
    id: 'notes',
    label: 'Notes',
    description: 'Thoughts, ideas and current interests.',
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
  tagline: 'Software Developer | AI & ML Enthusiast',
  availability: 'Available for projects',
  avatar: '/src/assets/images/profile_portrait_1796579917563.jpg',
};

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
    year: '2026',
    title: 'AI Safety Research',
    detail: 'Alignment & Eval Harnesses',
    accent: '#9B51E0',
    bg: '#EFE3FF',
  },
  {
    year: '2025',
    title: 'Portfolio OS',
    detail: 'React Three Fiber & GSAP',
    accent: '#2B8AE2',
    bg: '#DCEEFF',
  },
  {
    year: '2024',
    title: 'BSc Graduation',
    detail: 'Computer Science Honours',
    accent: '#34C759',
    bg: '#D4F8D4',
  },
];

export const EXPLORING_TOPICS = [
  {
    title: 'Currently exploring AI Safety & Alignment.',
    subtitle: 'Mechanistic interpretability, scalable oversight & evals',
    tag: 'Research',
  },
  {
    title: 'Building real-time 3D web interfaces.',
    subtitle: 'WebGL shaders, React Three Fiber & spatial motion',
    tag: 'Engineering',
  },
  {
    title: 'Reading: Human Compatible',
    subtitle: 'Stuart Russell · Provably beneficial AI systems',
    tag: 'Reading',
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
    heading: 'Selected Projects & Experience',
    items: [
      {
        title: 'Spatial Portfolio OS',
        meta: 'React Three Fiber · TypeScript · GSAP',
        body: 'Cross-device macOS, iPadOS, and iOS desktop environment with real-time 3D rendering.',
      },
      {
        title: 'Alignment Evaluation Suite',
        meta: 'Python · PyTorch · Open-Weight Models',
        body: 'Automated red-teaming and mechanistic probing benchmark for instruction-tuned LLMs.',
      },
      {
        title: 'GitHub & Open Source',
        meta: 'Full-Stack & ML Tooling',
        body: 'Contributor to developer tooling, visualization pipelines, and inference utilities.',
      },
    ],
  },
  about: {
    heading: 'Profile, Education & Skills',
    items: [
      {
        title: 'Software Developer | AI & ML Enthusiast',
        meta: 'Leicester, UK',
        body: 'Building thoughtful full-stack web software, interactive 3D graphics, and machine learning systems.',
      },
      {
        title: 'Education — Computer Science (Hons)',
        meta: 'University of Leicester',
        body: 'Focused on machine learning, distributed systems, and human-computer interaction.',
      },
      {
        title: 'Core Stack',
        meta: 'TypeScript · React · Python · PyTorch · Three.js',
        body: 'End-to-end product engineering from WebGL interfaces to scalable backend APIs.',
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
    heading: 'Places Lived, Studied & Travelled',
    items: [
      {
        title: 'Leicester, UK',
        meta: 'Current Base · Study & Work',
        body: 'Home city for university studies, software engineering, and research.',
      },
      {
        title: 'London, UK',
        meta: 'Tech & Food Trips',
        body: 'Hackathons, ML meetups, and favorite ramen spots.',
      },
      {
        title: 'Paris & Swiss Alps',
        meta: 'Travel & Hiking',
        body: 'Mountain ridge trails and European architectural photography.',
      },
    ],
  },
  contact: {
    heading: 'Email, LinkedIn & Social Links',
    items: [
      {
        title: 'Email',
        meta: 'hello@aswinsajan.dev',
        body: 'Open to software engineering roles, AI/ML collaborations, and freelance builds.',
      },
      {
        title: 'LinkedIn',
        meta: 'linkedin.com/in/aswinsajan',
        body: 'Connect for experience history, endorsements, and technical updates.',
      },
      {
        title: 'GitHub',
        meta: 'github.com/aswinsajan',
        body: 'Explore repositories, experiments, and open-source contributions.',
      },
    ],
  },
  library: {
    heading: "Books, Research & Things I'm Learning",
    items: [
      {
        title: 'AI Safety & Alignment',
        meta: 'Active Focus · 2026',
        body: 'Studying mechanistic interpretability, representation engineering, and scalable oversight.',
      },
      {
        title: 'Human Compatible — Stuart Russell',
        meta: 'Book · AI Foundations',
        body: 'Designing objective-uncertain systems aligned with human preferences.',
      },
      {
        title: 'Real-Time Rendering',
        meta: 'Graphics & Shaders',
        body: 'Physically-based rendering, post-processing, and WebGL optimization.',
      },
    ],
  },
  notes: {
    heading: 'Thoughts, Ideas & Current Interests',
    items: [
      {
        title: 'Interfaces as Playgrounds',
        meta: 'Design Note',
        body: 'Software feels alive when spatial metaphors, typography, and motion work together without clutter.',
      },
      {
        title: 'Evaluating Reasoning Faithfulness',
        meta: 'Research Note',
        body: 'Testing whether chain-of-thought explanations reflect internal circuit activations.',
      },
    ],
  },
};
