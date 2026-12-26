/**
 * Single source of truth for everything that is not a project.
 * Facts come from MASTER_RESUME.md (locked metrics never change) and the
 * SER-590 / ACPA project records. Update here; every page reads from this file.
 */

export const person = {
  name: 'Dipesh Gupta',
  shortName: 'Dipesh',
  role: 'Software engineer · applied ML',
  location: 'Phoenix, Arizona',
  email: 'dipeshgupta2010@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dipeshgupta09/',
  github: 'https://github.com/dgupta98',
  githubLegacy: 'https://github.com/Dipesh30',
  resume: 'https://drive.google.com/file/d/1oZitNXp8Y4LehC7v9RD5XUWI7WsGzEU_/view?usp=sharing',
  site: 'https://dipeshgupta.netlify.app',
  headline: 'I build systems that read the signal in messy data, and the software around them that people actually use.',
  intro:
    "I spent four years building backend systems at Cognizant and Vrize, including a migration of more than 133 million orders. Now I'm finishing my master's at Arizona State and writing my thesis on how students program. I like messy data, real stakes, and answers I can explain to anyone.",
  availability: "I'm open to full-time SWE and ML engineering roles from May 2027.",
} as const;

export const now = [
  { label: 'Thesis', text: 'Process vs. structure in student programming data, with Dr. Ruben Acuña' },
  { label: 'Teaching', text: 'I grade SER 334, Operating Systems & Networks' },
  { label: 'Looking', text: 'Full-time SWE / ML engineering roles from May 2027' },
] as const;

export type Role = {
  org: string;
  title: string;
  period: string;
  start: number; // fractional year, used by the timeline plot
  end: number | null;
  place: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    org: 'Arizona State University × Honeywell',
    title: 'Technical Lead, AI Challenge for Pilot Assist (ACPA)',
    period: 'Aug 2026 – Nov 2026',
    start: 2026.6,
    end: 2026.9,
    place: 'Tempe, AZ',
    points: [
      'I led the engineering side of a faculty-led team building AI-assisted NOTAM prioritization from real flight-operations data.',
      'I owned the pipeline end to end: NOTAM parsing, a learned relevance ranker, a reproducible evaluation harness and the technical report.',
    ],
    tags: ['ML', 'NLP', 'Research'],
  },
  {
    org: 'Arizona State University',
    title: 'Computer Science Grader, SER 334',
    period: 'Jan 2026 – Present',
    start: 2026.0,
    end: null,
    place: 'Tempe, AZ',
    points: [
      'I grade programming assignments, quizzes and exams for Operating Systems & Networks, and I help students work through the concepts.',
      'I built automated grading scripts that mirror the course rubric so feedback is fast and consistent.',
    ],
    tags: ['Teaching', 'C'],
  },
  {
    org: 'Cognizant',
    title: 'Product Development Specialist',
    period: 'Nov 2022 – Jul 2025',
    start: 2022.85,
    end: 2025.55,
    place: 'India',
    points: [
      'I led the IBM Sterling OMS upgrade from v9.4 to v10 on cloud, modernizing the architecture and cutting system latency.',
      'I architected a dual-system demand sync that kept 99.9% accuracy across 8M+ order migrations.',
      'I engineered a migration framework that moved 133M+ legacy orders with automated ETL, Python tooling and Jenkins monitoring.',
      'I built an order archival and restoration system that improved operations-team SLAs by 35%.',
      'I cut time-to-production by 40% with custom test pipelines and integration suites.',
    ],
    tags: ['Backend', 'Java', 'Data'],
  },
  {
    org: 'Vrize',
    title: 'Data Analyst',
    period: 'Apr 2021 – Nov 2022',
    start: 2021.3,
    end: 2022.85,
    place: 'India',
    points: [
      'I designed key modules of a custom order management system, integrating financial publishing and shipment workflows.',
      'I architected a GTIN utility that optimized product allocation across distribution centers: lot codes, shipping windows, dynamic stock thresholds.',
      'I built ML-driven models over supply-chain data to automate pattern recognition in procurement.',
    ],
    tags: ['Backend', 'Data', 'ML'],
  },
  {
    org: 'IntelliNature',
    title: 'Data Scientist Consultant',
    period: 'Mar 2021 – Apr 2021',
    start: 2021.2,
    end: 2021.3,
    place: 'Remote',
    points: ['I built a Python scraping pipeline (BeautifulSoup, Selenium) over dynamic third-party portals and shaped the output for analytics.'],
    tags: ['Data'],
  },
];

export const education = [
  {
    school: 'Arizona State University',
    degree: 'M.S. Software Engineering, thesis track (AI focus)',
    period: 'Aug 2025 – May 2027',
    note: 'I have a 4.0 GPA. My thesis is on interpretable signals in student programming data, and Dr. Ruben Acuña chairs it.',
  },
  {
    school: 'B. P. Poddar Institute of Management and Technology',
    degree: 'B.Tech. Electrical Engineering',
    period: 'Aug 2016 – Jun 2020',
    note: 'I studied signals and control systems, and built the first ML projects that pulled me toward software.',
  },
] as const;

export const awards = [
  { year: 2026, title: 'Winner', event: 'GlobeHack S1', project: 'lofty-morning-handoff' },
  { year: 2026, title: 'Best Project', event: 'ASU Principled AI Spark Challenge', project: 'zeno' },
  { year: 2026, title: 'Best Accessibility', event: 'HackForge', project: 'hackforge' },
  { year: 2026, title: 'Best Impact Signal', event: 'PlanAI hackathon', project: 'planai' },
  { year: 2026, title: 'Prototyping Track Winner', event: 'AI Scholar Program', project: null },
] as const;

export const publication = {
  title: 'Deepfake Detection using Inception-ResNetV2',
  venue: 'IEEE ICACFCT 2021',
  role: 'Co-author',
  url: 'https://ieeexplore.ieee.org/document/9837351',
  summary:
    'I co-authored this paper on detecting manipulated images with a deep-learning model, Inception-ResNetV2, evaluated with standard classification metrics.',
} as const;

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'TypeScript', 'SQL', 'C'] },
  { group: 'ML & data', items: ['PyTorch', 'scikit-learn', 'LightGBM', 'Transformers', 'RAG', 'FAISS', 'ChromaDB', 'Pandas'] },
  { group: 'Backend', items: ['Spring Boot', 'FastAPI', 'IBM Sterling OMS', 'REST', 'Microservices', 'PostgreSQL', 'ClickHouse'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Tailwind'] },
  { group: 'Ops & cloud', items: ['Docker', 'GitHub Actions', 'Jenkins', 'AWS', 'GCP / Cloud Run', 'Vercel', 'Netlify'] },
] as const;

export const recommendations = [
  {
    name: 'Vijay Thumma',
    role: 'Technical Product Architect, IBM Certified Architect',
    quote:
      'Dipesh has consistently demonstrated exceptional technical expertise, initiative, and reliability. His proactive problem-solving and deep understanding of systems have played a key role in enhancing platform stability and overall team efficiency.',
  },
  {
    name: 'Bharath Sandapatla',
    role: 'Senior Associate, Cognizant',
    quote:
      'Dipesh has played a pivotal role in several high-impact projects. His contributions in building robust microservices using Spring Boot have been instrumental in the success of these initiatives.',
  },
  {
    name: 'Hamsa S',
    role: 'Omni-channel fulfillment SME, IBM Sterling OMS',
    quote:
      'Dipesh stands out for his strong command over IBM Sterling OMS. He has consistently demonstrated deep technical knowledge, hands-on expertise, and a proactive approach to problem-solving.',
  },
] as const;

export const leadership = [
  'I was Sponsorship Head for TechStorm 2.19, a tech fest with 2,000+ attendees. I led a 10-person team and we raised ₹1.5L+.',
  "I'm a member of the ASU AI Society.",
  'I volunteered in power operations at the FIFA U-17 World Cup India 2017.',
] as const;

/** Points plotted on the home-page career trace. x = fractional year. */
export const milestones = [
  { x: 2020.5, label: 'B.Tech. EE', detail: 'Graduated, first ML projects' },
  { x: 2021.6, label: 'IEEE paper', detail: 'Deepfake detection, ICACFCT' },
  { x: 2022.85, label: 'Cognizant', detail: '133M+ orders migrated' },
  { x: 2025.65, label: 'ASU', detail: 'M.S. Software Engineering' },
  { x: 2026.2, label: '4 awards', detail: 'Hackathon season' },
  { x: 2026.75, label: 'Thesis', detail: 'Process vs. structure' },
] as const;
