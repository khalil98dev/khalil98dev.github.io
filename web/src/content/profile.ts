import type { Education, Experience, Language, Profile, ProgrammingLanguage, Tool, Project, SkillGroup, Training } from '@/types';

/**
 * Resume content — sourced from Khalil_Bachir_Resume_Updated.md.
 * Edit here (or later move behind the API in src/services/api.ts).
 */

export const programmingLanguages: ProgrammingLanguage[] = [
  {
    name: 'C#',
    icon: '/content/langs/csharp.svg',
    category: 'Backend & Enterprise',
    role: 'Primary Backend & Enterprise',
    tag: 'Core Specialization',
    level: '3+ Years Experience',
    accent: '#7d4cdb',
    description:
      'Primary language for production backends, ASP.NET Core REST APIs, Clean Architecture, Entity Framework Core, and WPF desktop software.',
  },
  {
    name: 'C++',
    icon: '/content/langs/cplusplus.svg',
    category: 'Core Computer Science',
    role: 'Algorithms & Computing Foundations',
    tag: '800+ Challenges',
    level: 'Algorithmic Mastery',
    accent: '#00599c',
    description:
      'Deep foundation with 800+ algorithmic challenges solved, memory management, pointers, and object-oriented architecture in ProgrammingAdvices.',
  },
  {
    name: 'TypeScript',
    icon: '/content/langs/typescript.svg',
    category: 'Front-End & Full-Stack',
    role: 'Type-Safe Web Applications',
    tag: 'Modern Web',
    level: 'Production-Ready',
    accent: '#3178c6',
    description:
      'Strict type systems, modern React UI architectures, scalable interfaces, and robust client-side API integrations.',
  },
  {
    name: 'Dart',
    icon: '/content/langs/dart.svg',
    category: 'Mobile & Client',
    role: 'Cross-Platform Mobile',
    tag: 'Flutter Apps',
    level: 'Mobile Integration',
    accent: '#00b4ab',
    description:
      'Cross-platform mobile client development with Flutter, state management, and real-time backend synchronization for MedStore.',
  },
  {
    name: 'JavaScript',
    icon: '/content/langs/javascript.svg',
    category: 'Web & Scripting',
    role: 'Dynamic Client & Scripting',
    tag: 'ES6+ & Async',
    level: 'Interactive Web',
    accent: '#d97706',
    description:
      'Modern asynchronous workflows, DOM events, client-side API consumption, and lightweight web utilities.',
  },
  {
    name: 'HTML',
    icon: '/content/langs/html5.svg',
    category: 'Web Standards',
    role: 'Semantic Structure & Accessibility',
    tag: 'HTML5 Standards',
    level: 'Semantic Web',
    accent: '#e34f26',
    description:
      'Modern semantic document architecture, web standards, accessibility (a11y), and SEO-optimized structures.',
  },
  {
    name: 'CSS',
    icon: '/content/langs/css3.svg',
    category: 'UI / UX Engineering',
    role: 'Design Systems & Layouts',
    tag: 'Apple Design & Motion',
    level: 'Modern Layouts',
    accent: '#1572b6',
    description:
      'Modern Flexbox, CSS Grid, custom properties, responsive breakpoints, fluid typography, glassmorphism, and smooth transitions.',
  },
];

export const tools: Tool[] = [
  { name: 'SQL Server',      icon: '/content/langs/microsoftsqlserver.svg', accent: '#cc2927', tag: 'Database' },
  { name: 'SQLite',          icon: '/content/langs/sqlite.svg',             accent: '#0f80cc', tag: 'Database' },
  { name: 'ADO.NET',         icon: '/content/langs/adonet.png',             accent: '#512BD4', tag: 'Data Access' },
  { name: 'EF Core',         icon: '/content/langs/efcore.png',             accent: '#5C2D91', tag: 'ORM' },
  { name: 'Docker',          icon: '/content/langs/docker.svg',             accent: '#0db7ed', tag: 'DevOps' },
  { name: 'Docker Compose',  icon: '/content/langs/dockercompose.png',      accent: '#0db7ed', tag: 'DevOps' },
  { name: 'WPF',             icon: '/content/langs/wpf.png',                accent: '#0078d4', tag: 'Desktop' },
  { name: 'WinForms',        icon: '/content/langs/winforms.png',           accent: '#00adef', tag: 'Desktop' },
  { name: 'IIS',             icon: '/content/langs/iis.png',                accent: '#003865', tag: 'Web Server' },
  { name: 'Git',             icon: '/content/langs/git.svg',                accent: '#f05032', tag: 'Version Control' },
  { name: 'GitHub',          icon: '/content/langs/github.svg',             accent: '#333333', tag: 'Collaboration' },
  { name: 'GitLab',          icon: '/content/langs/gitlab.svg',             accent: '#e2432a', tag: 'Collaboration' },
];

export const profile: Profile = {
  name: 'Khalil Bachir',
  firstName: 'Khalil',
  role: 'Backend .NET Developer',
  headline: 'ASP.NET Core Specialist',
  location: 'Sétif, Algeria',
  email: 'khalilbachir98@outlook.com',
  phone: '+213 771 27 88 44',
  availability: 'Open to freelance & business collaborations',
  avatar: '/content/profile/profile-cutout.webp',
  avatarSm: '/content/profile/profile-sm.webp',
  summary: [
    'Backend .NET Developer with 3+ years of hands-on experience building business applications and backend systems using C#, ASP.NET Core, Entity Framework Core, and relational databases.',
    'Experienced in Clean Architecture, RESTful API development, database design, authentication and authorization, and desktop application development with WPF. Familiar with Domain-Driven Design, domain events, message-broker integration, real-time notifications, and Flutter application integration.',
  ],
  links: [
    { label: 'LinkedIn', url: 'https://linkedin.com/in/khalilbachir', icon: 'linkedin' },
    { label: 'GitHub', url: 'https://github.com/khalil98dev', icon: 'github' },
    { label: 'Email', url: 'mailto:khalilbachir98@outlook.com', icon: 'mail' },
    { label: 'Phone', url: 'tel:+213771278844', icon: 'phone' },
  ],
  stats: [
    { value: '3+', label: 'Years building backends' },
    { value: '30', label: 'Verified certificates' },
    { value: '800+', label: 'Algorithmic challenges solved' },
    { value: '4', label: 'Shipped business systems' },
  ],
};

export const skills: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'server',
    accent: '#0071e3',
    items: ['C#', '.NET / .NET Core', 'ASP.NET Core', 'RESTful APIs', 'Entity Framework Core', 'ADO.NET', 'Mediator Pattern', 'FluentValidation'],
  },
  {
    id: 'architecture',
    title: 'Architecture & Design',
    icon: 'layers',
    accent: '#7d4cdb',
    items: ['Clean Architecture', 'Layered / Three-Tier', 'Domain-Driven Design', 'Domain Events', 'SOLID Principles', 'Dependency Injection', 'DTO Pattern'],
  },
  {
    id: 'security',
    title: 'Security',
    icon: 'shield',
    accent: '#1d9a4b',
    items: ['JWT Auth', 'Role & Ownership-Based Access', 'Refresh Tokens', 'Rate Limiting', 'HTTPS & CORS', 'Audit Logging'],
  },
  {
    id: 'data',
    title: 'Databases & Messaging',
    icon: 'database',
    accent: '#e3389b',
    items: ['PostgreSQL', 'SQL Server', 'SQLite', 'T-SQL', 'Normalization', 'Indexing & Query Optimization', 'RabbitMQ'],
  },
  {
    id: 'clients',
    title: 'Desktop, Mobile & Integrations',
    icon: 'devices',
    accent: '#ff9f0a',
    items: ['WPF', 'Flutter', 'Dart', 'SignalR', 'Cloudflare R2', 'REST Integration'],
  },
  {
    id: 'tools',
    title: 'Web & Tooling',
    icon: 'tools',
    accent: '#00b4ab',
    items: ['HTML5 / CSS3', 'JavaScript', 'TypeScript', 'Git & GitHub', 'Swagger / OpenAPI', 'Postman', 'Docker & Compose', 'AI-Assisted Workflows'],
  },
];

export const experience: Experience[] = [
  {
    id: 'cirtasoft',
    role: 'Backend .NET Developer',
    company: 'CirtaSoft',
    period: '2026 — Present',
    current: true,
    projects: [
      {
        name: 'Project Management SaaS',
        points: [
          'Develop and maintain backend functionality using .NET and PostgreSQL within a team-defined service architecture.',
          'Apply Domain-Driven Design and domain events to support business workflows.',
          'Contribute to event-driven integration using RabbitMQ as the message broker.',
          'Build features around projects, phases, cycles, priorities, and resources.',
        ],
      },
    ],
  },
  {
    id: 'gnt',
    role: 'IT Developer',
    company: 'GNT Telecom',
    period: '2025 — 2026',
    projects: [
      {
        name: 'DISTIS — Distribution Management System',
        points: [
          'Built backend functionality with ASP.NET Core following Clean Architecture.',
          'Implemented RESTful APIs for distribution workflows and integrations.',
          'Delivered JWT auth, ownership-based authorization, refresh tokens, rate limiting, HTTPS, CORS and audit logging.',
          'Documented APIs with Swagger / OpenAPI.',
        ],
      },
      {
        name: 'Order Manager Light',
        points: [
          'Local order management app with .NET, WPF and SQLite.',
          'Workflows for client accounts, inventory, orders and payment tracking.',
        ],
      },
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Backend Developer',
    company: 'Independent',
    period: '2024 — 2025',
    projects: [
      {
        name: 'Business applications',
        points: [
          'Developed business applications with C#, .NET, SQL Server and RESTful APIs.',
          'Connected desktop applications with web and mobile services.',
          'Designed database structures and business logic for operational workflows.',
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'medstore',
    name: 'MedStore',
    subtitle: 'University documents & services platform',
    stack: ['ASP.NET Core', 'Clean Architecture', 'PostgreSQL', 'EF Core', 'SignalR', 'Cloudflare R2', 'WPF', 'Flutter'],
    points: [
      'REST APIs with Clean Architecture, Mediator pattern and FluentValidation.',
      'Real-time notifications with SignalR, document storage on Cloudflare R2.',
      'WPF admin application and a Flutter mobile app on the same backend.',
    ],
    url: 'https://medstore-setif.com',
    kind: 'freelance',
    accent: '#0071e3',
  },
  {
    id: 'waqoud',
    name: 'Waqoud',
    subtitle: 'Fuel station management system',
    stack: ['C#', '.NET Core', 'WPF', 'EF Core', 'SQL Server Express'],
    points: [
      'Windows desktop app structured in presentation, business and data layers.',
      'Reliable local persistence and business workflows for station operations.',
    ],
    kind: 'freelance',
    accent: '#ff9f0a',
  },
  {
    id: 'payroll',
    name: 'Attendance & Payroll',
    subtitle: 'Employee attendance and payroll automation',
    stack: ['C#', '.NET', 'SQL Server'],
    points: ['Attendance tracking and payroll calculations.', 'Structured data access and reporting workflows that automate HR routines.'],
    kind: 'freelance',
    accent: '#30d158',
  },
  {
    id: 'dvld',
    name: 'DVLD',
    subtitle: 'Driver & license management system',
    stack: ['C#', '.NET', 'SQL Server'],
    points: ['Driver registration, testing and license management.', 'Data validation and structured database operations.'],
    kind: 'freelance',
    accent: '#bf5af2',
  },
];

export const training: Training[] = [
  { provider: 'Metigator', items: ['Mastering ASP.NET Core: Concepts to Production-Ready APIs'] },
  {
    provider: 'ProgrammingAdvices',
    items: [
      'C#, C++, OOP, Data Structures, Algorithms & Problem Solving',
      'Databases: SQL, T-SQL, ADO.NET and Entity Framework Core',
      'Software engineering: SOLID principles and design fundamentals',
      'Web: HTML, CSS, JavaScript and TypeScript',
    ],
  },
];

export const foundation: string[] = [
  'Solved 800+ algorithmic challenges in C++, strengthening data-structure and problem-solving skills.',
  'Built console-based banking and transaction systems using object-oriented programming.',
  'Developed logic-based console games focused on clean code and input validation.',
];

export const education: Education[] = [
  { degree: "Master's Degree in Biology — Parasitology", school: 'Sétif 1 University', period: '2017 — 2022' },
];

export const languages: Language[] = [
  { name: 'Arabic', level: 'Native', value: 100 },
  { name: 'English', level: 'B1', value: 55 },
  { name: 'French', level: 'B1', value: 55 },
];
