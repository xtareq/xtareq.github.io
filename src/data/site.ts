// Home page content. Edit this file to update the site; the markup lives in src/components/home/.
// Strings marked "HTML" may contain inline tags such as <a> and <strong>.

export const site = {
  name: 'Md Tareq Hossain',
  url: 'https://xtareq.github.io',
  title: 'Md Tareq Hossain — Full Stack Software Engineer',
  description:
    'Portfolio of Md Tareq Hossain, Full Stack Software Engineer specializing in enterprise web/mobile applications and healthcare data analytics, and creator of the MeghJs framework.',
  ogDescription:
    '10+ years building enterprise web, mobile and data analytics software. Creator of MeghJs, XEditor and Markdown Reader.',
  cv: '/assets/Md-Tareq-Hossain-CV.pdf',
  portrait: '/assets/tareq.jpg',
  location: 'Sylhet, BD',
};

export const hero = {
  status: 'AVAILABLE FOR NEW OPPORTUNITIES',
  role: 'Full Stack Software Engineer — Web, Mobile & Data Analytics',
  lede: '10+ years building enterprise web and hybrid mobile applications for international clients — from healthcare and insurance analytics dashboards to financial platforms. Angular, React, Node.js, .NET, Python, and SQL, end to end. On the side, I build open-source tools and native desktop apps.',
};

export type Accent = 'teal' | 'amber';

/** Hero metric strip. `spark` is an SVG polyline in a 100×22 box. */
export const metrics: { value: number; unit: string; label: string; accent: Accent; spark: string }[] = [
  { value: 10, unit: '+ yrs', label: 'Experience', accent: 'teal', spark: '0,18 15,12 30,14 45,6 60,9 75,3 100,5' },
  { value: 25, unit: '%', label: 'Avg. Cost Cut', accent: 'amber', spark: '0,4 20,10 40,8 60,16 80,14 100,20' },
  { value: 50, unit: '%', label: 'Engagement Lift', accent: 'teal', spark: '0,20 20,16 40,17 60,9 80,6 100,2' },
  { value: 3, unit: 'industries', label: 'Domain Coverage', accent: 'amber', spark: '0,10 20,6 40,12 60,8 80,14 100,7' },
];

export const about = {
  title: 'Engineer by trade, analyst by habit',
  /** HTML */
  paragraphs: [
    "I'm a full stack engineer based in Sylhet, Bangladesh, with <strong>10+ years</strong> of experience shipping production software for clients across the US and beyond. My work spans the entire stack — from Angular and React front ends to Node.js and ASP.NET services, backed by SQL Server and Snowflake.",
    'What sets my recent work apart is <strong>data</strong>: at Goldner Capital Management I built analytics platforms that turned raw Medicaid, Medicare, and insurance policy data into real-time dashboards used by non-technical stakeholders to make decisions — using Python and Snowflake for processing, and React/Angular for the interfaces on top.',
    'Outside client work, I build and ship my own tools — including <strong>MeghJs</strong> (formerly Avleon), an open-source TypeScript backend framework; <strong>XEditor</strong>, a native Rust-based code editor published on the Microsoft Store; and <strong>Markdown Reader</strong>, a Windows desktop app for reading Markdown — and write about TypeScript and software design on dev.to.',
  ],
  facts: [
    { k: 'Location', v: 'Sylhet, Bangladesh' },
    { k: 'Nationality', v: 'Bangladeshi' },
    { k: 'Role', v: 'Full Stack Engineer' },
    { k: 'Focus', v: 'Web · Mobile · Data' },
    { k: 'Status', v: 'Open to work', accent: true },
  ],
};

export const experience: { period: string; title: string; company: string; points: string[]; stack: string[] }[] = [
  {
    period: 'SEP 2023 — PRESENT',
    title: 'Software Engineer (Remote)',
    company: 'MobileOne Technology · International Client',
    /** HTML */
    points: [
      'Sole developer of a multi-tenant promoter management system (NestJS, Angular 21): campaign staffing, attendance, period-based task compliance, payments, and expense approvals. <a href="/case-studies/pms.html">Case study →</a>',
      'Lead developer of a hotel laundry platform covering pickup requests, driver proof of delivery, plant integration over MQTT, and billing. <a href="/case-studies/laundry.html">Case study →</a>',
      'Also lead developer on a complaint despatch platform with two-way contractor integrations, a planogram platform with an offline field app, an NFC bin-inspection app handling about 1,000 inspections a day, and a safety reporting app for Android and iOS. <a href="#case-studies">All case studies →</a>',
      'Design scalable REST APIs and core business modules; build reusable components and optimize performance.',
      'Collaborate daily with distributed Agile teams across time zones to plan sprints and deliver on schedule.',
    ],
    stack: ['Angular', 'NestJS', 'Node.js', 'Ionic', 'ASP.NET', 'C#', 'TypeScript', 'SQL Server'],
  },
  {
    period: 'MAY 2022 — JUL 2023',
    title: 'Full Stack Developer (Remote)',
    company: 'Goldner Capital Management · International Client',
    points: [
      'Reduced development costs by ~25% by architecting and standardizing reusable component libraries.',
      'Built healthcare analytics platforms and dashboards covering Medicaid, Medicare, and other insurance policy data, increasing client engagement by 50%. <a href="/case-studies/healthcare.html">Case study →</a>',
      'Processed large-scale healthcare/insurance datasets with Python and Snowflake to generate statistics for real-time policy and claims dashboards, built with React and Angular.',
      'Improved workforce planning efficiency by 25% through custom scheduling and resource-allocation tools.',
    ],
    stack: ['Node.js', 'Angular', 'React', 'Python', 'Snowflake', 'SQL Server', 'WebSocket'],
  },
  {
    period: 'JAN 2016 — MAR 2022',
    title: 'Web Application Developer → Senior Full Stack Developer',
    company: 'Webnest · Sylhet, Bangladesh',
    points: [
      'Built restaurant management and school management systems for local and international clients over a 6-year tenure, progressing to Senior Full Stack Developer.',
      'Owned architecture, deployment, testing, and production support; mentored junior developers on code quality.',
    ],
    stack: ['ASP.NET', 'Angular', 'JavaScript', 'TypeScript', 'SQL Server'],
  },
];

/** `spark` is an SVG polyline in a 200×36 box. */
export const projects: {
  title: string;
  badge: string;
  accent: Accent;
  spark: string;
  /** HTML */
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
}[] = [
  {
    title: 'MeghJs — Backend Framework',
    badge: 'Open Source',
    accent: 'teal',
    spark: '0,26 25,20 50,22 75,10 100,14 125,4 150,8 175,2 200,6',
    description:
      'A TypeScript-first web framework built on Fastify (formerly Avleon) — decorator-based routing, built-in dependency injection, validation, automatic OpenAPI docs, mail, and a CLI. Designed to cut REST API boilerplate to a minimum. Published on npm as <code>@meghjs/*</code>.',
    stack: ['TypeScript', 'Fastify', 'OpenAPI', 'npm'],
    links: [
      { label: 'Docs ↗', href: 'https://meghjs.github.io' },
      { label: 'GitHub ↗', href: 'https://github.com/meghjs/megh' },
    ],
  },
  {
    title: 'Markdown Reader — Windows App',
    badge: 'New · v1.0',
    accent: 'amber',
    spark: '0,28 25,24 50,26 75,16 100,18 125,10 150,12 175,5 200,3',
    description:
      'A lightweight Markdown reader for Windows. Opens files, whole folders, or links straight from GitHub and GitLab, with GitHub-flavored rendering, syntax highlighting, light and dark themes, and paged reading views. Open source under MIT.',
    stack: ['C#', '.NET 10', 'WPF', 'WiX'],
    links: [
      { label: 'Download ↗', href: 'https://github.com/xtareq/mdr/releases/latest' },
      { label: 'GitHub ↗', href: 'https://github.com/xtareq/mdr' },
    ],
  },
  {
    title: 'XEditor — Native Code Editor',
    badge: 'Microsoft Store',
    accent: 'teal',
    spark: '0,10 25,14 50,8 75,18 100,12 125,22 150,16 175,26 200,20',
    description:
      'A fast, lightweight code editor for Windows, built solo with Rust and WebView2 for native performance — instant startup, low memory use, syntax highlighting, no account required. Published and live on the Microsoft Store.',
    stack: ['Rust', 'WebView2', 'Desktop App'],
    links: [{ label: 'View on Microsoft Store ↗', href: 'https://apps.microsoft.com/detail/9p8x3hzwltsr' }],
  },
];

export const writing: { meta: string; title: string; summary: string; href: string }[] = [
  {
    meta: 'DEV COMMUNITY · SEP 2025 · TYPESCRIPT',
    title: 'The Art of Beautiful Functions in TypeScript',
    summary:
      "On using TypeScript's type system as a design tool — type-first function signatures, generics, overloads, and Result-based error handling that make intent explicit and catch mistakes before runtime.",
    href: 'https://dev.to/xtareq/the-art-of-beautiful-functions-in-typescript-1eb7',
  },
  {
    meta: 'DEV COMMUNITY · JAN 2025 · .NET · AI',
    title: 'Function Calling with Semantic Kernel',
    summary:
      'Connecting a local Ollama model (Llama 3.1) to Microsoft Semantic Kernel in .NET, then using function calling so the model can work with your own internal data.',
    href: 'https://dev.to/xtareq/connecting-ollama-with-microsoft-semantic-kernel-3l6p',
  },
];

export const skills: { name: string; items: string[] }[] = [
  { name: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { name: 'Backend & Data', items: ['Node.js', 'ASP.NET', 'C#', 'Python', 'Fastify', 'REST APIs', 'WebSocket', 'Socket.IO'] },
  { name: 'Mobile', items: ['Ionic', 'Capacitor'] },
  { name: 'Databases', items: ['SQL Server', 'Snowflake', 'MySQL', 'Redis'] },
  { name: 'DevOps & Other', items: ['Docker', 'Git', 'GitHub Actions', 'Go', 'Java'] },
  { name: 'Desktop', items: ['.NET', 'WPF', 'Rust', 'WebView2', 'WiX'] },
];

export const education: { title: string; sub: string; when: string }[] = [
  { title: 'Diploma in Computer Science (2-Year Program)', sub: 'Pure IT & Technical Training Institute, Bangladesh', when: 'Completed' },
  { title: 'Bachelor of Arts (English)', sub: 'Sikkim Manipal University (Online)', when: 'In Progress' },
  { title: 'Higher Secondary Certificate (Business Studies)', sub: 'Jalalabad Cantonment Public School and College, Bangladesh', when: 'Completed' },
  { title: 'Become a Full-Stack Web Developer — LinkedIn Learning', sub: 'Web Development, Full-Stack Development', when: '2018' },
];

export const contact: { k: string; v: string; href: string; external?: boolean }[] = [
  { k: 'Email', v: 'xtrinsic96@gmail.com', href: 'mailto:xtrinsic96@gmail.com' },
  { k: 'Phone', v: '+880 1852 795173', href: 'tel:+8801852795173' },
  { k: 'LinkedIn', v: '/in/xtrinsictareq', href: 'https://linkedin.com/in/xtrinsictareq', external: true },
  { k: 'GitHub', v: '/xtareq', href: 'https://github.com/xtareq', external: true },
];
