import type { L10n } from './i18n';

/* ==========================================================================
   The film — six scenes of one working day in Sétif, joined by five
   camera moves. Each scene is one commit on the git rail.
   ========================================================================== */

export const WHATSAPP_NUMBER = '213771278844';
export const EMAIL = 'khalilbachir98@outlook.com';

export function whatsappLink(lang: 'en' | 'ar') {
  const text =
    lang === 'ar'
      ? 'مرحبا خليل، عندي مشروع وأريد أن أتحدث معك عنه.'
      : "Hi Khalil, I saw your portfolio and I have a project I'd like to talk about.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export interface Scene {
  id: string;
  hash: string;
  /** Conventional-commit message typed into the terminal caption. */
  commit: string;
  /** Documentary clock for this scene, minutes since midnight. */
  clock: number;
  /** Horizontal focal point (0..1) used to keep the subject in frame on narrow screens. */
  focusX: number;
  label: L10n;
  subtitle: L10n;
  /** Sound cue fired when the scene lands. */
  cue?: 'chime' | 'marker' | 'deploy';
}

export const scenes: Scene[] = [
  {
    id: 'init',
    hash: 'a1f3e9c',
    commit: 'chore(init): coffee, laptop, Sétif sunrise',
    clock: 6 * 60 + 41,
    focusX: 0.55,
    label: { en: 'Init', ar: 'البداية' },
    subtitle: {
      en: 'Sétif, Algeria. Every project starts before the city wakes up.',
      ar: 'سطيف، الجزائر. كل مشروع يبدأ قبل أن تستيقظ المدينة.',
    },
  },
  {
    id: 'brief',
    hash: '4c7d21b',
    commit: 'docs(brief): listen first, then write the spec',
    clock: 9 * 60 + 12,
    focusX: 0.6,
    label: { en: 'Brief', ar: 'الفهم' },
    subtitle: {
      en: 'First, I listen. Your goals become a written spec with clear scope, milestones and a price you can plan on.',
      ar: 'أولاً أستمع. أهدافك تتحول إلى وثيقة واضحة: النطاق، المراحل، وسعر تستطيع التخطيط عليه.',
    },
    cue: 'chime',
  },
  {
    id: 'blueprint',
    hash: '9e02f5a',
    commit: 'arch: clean architecture + database schema',
    clock: 11 * 60 + 34,
    focusX: 0.4,
    label: { en: 'Blueprint', ar: 'التصميم' },
    subtitle: {
      en: 'Then the blueprint: clean architecture and a database built to grow, before a single line of code.',
      ar: 'ثم المخطط: بنية نظيفة وقاعدة بيانات مصممة لتكبر مع مشروعك، قبل كتابة أي سطر برمجي.',
    },
    cue: 'marker',
  },
  {
    id: 'api',
    hash: 'd58b3e0',
    commit: 'feat(api): ASP.NET Core endpoints, secured with JWT',
    clock: 21 * 60 + 7,
    focusX: 0.5,
    label: { en: 'Backend', ar: 'الخادم' },
    subtitle: {
      en: 'The engine: fast, secure .NET APIs. Auth, roles, rate limits and audit logs, the parts you never see but always feel.',
      ar: 'المحرك: واجهات ‎.NET‏ سريعة وآمنة. صلاحيات، أدوار، حماية وسجلات، أشياء لا تراها لكنك تشعر بها دائماً.',
    },
  },
  {
    id: 'ui',
    hash: '7a4c90f',
    commit: 'feat(ui): React + TypeScript interface, tested on mobile',
    clock: 23 * 60 + 18,
    focusX: 0.45,
    label: { en: 'Interface', ar: 'الواجهة' },
    subtitle: {
      en: 'The face of it: a React + TypeScript interface that works as well on a phone as on a desktop.',
      ar: 'الواجهة: تطبيق React و TypeScript يعمل على الهاتف بنفس جودة الحاسوب.',
    },
  },
  {
    id: 'release',
    hash: 'e3b0c44',
    commit: 'release: v1.0 → production',
    clock: 23 * 60 + 59,
    focusX: 0.45,
    label: { en: 'Release', ar: 'الإطلاق' },
    subtitle: {
      en: 'Ship day. Tested, deployed, handed over with documentation, and I stay on for support.',
      ar: 'يوم الإطلاق. مُختبر، منشور، مُسلّم مع التوثيق، وأبقى معك للدعم.',
    },
    cue: 'deploy',
  },
];

/**
 * Scroll timeline, in viewport heights. A "hold" rests on a scene;
 * a "move" scrubs the camera clip from scene i to scene i+1.
 */
export const HOLD = [1.0, 0.7, 0.7, 0.7, 0.7, 0.9];
export const MOVE = [1.5, 1.5, 1.7, 1.4, 1.5];

/** Post-film commits on the git rail, keyed by section id. */
export const tailCommits: { id: string; hash: string; commit: string; label: L10n }[] = [
  { id: 'readme', hash: 'b19e7d2', commit: 'docs: README.md', label: { en: 'About', ar: 'عني' } },
  { id: 'work', hash: 'f04a6c8', commit: 'log: past releases', label: { en: 'Work', ar: 'أعمالي' } },
  { id: 'stack', hash: '2d9e1fb', commit: 'deps: the stack', label: { en: 'Stack', ar: 'الأدوات' } },
  { id: 'contact', hash: 'HEAD', commit: 'merge: your-project → main', label: { en: 'Contact', ar: 'تواصل' } },
];

/* ------------------------------ copy ------------------------------ */

export const copy = {
  eyebrow: { en: 'A short documentary about building software', ar: 'فيلم قصير عن صناعة البرمجيات' },
  name: { en: 'Khalil Bachir', ar: 'خليل بشير' },
  role: { en: 'Full-stack developer · .NET + React', ar: 'مطوّر Full-stack ‏· ‎.NET + React' },
  scrollToPlay: { en: 'Scroll to play', ar: 'مرّر للتشغيل' },
  startProject: { en: 'Start a project', ar: 'ابدأ مشروعك' },
  sound: { en: 'Sound', ar: 'الصوت' },
  on: { en: 'on', ar: 'تشغيل' },
  off: { en: 'off', ar: 'إيقاف' },
  replay: { en: 'Replay the film', ar: 'إعادة الفيلم' },

  aboutTitle: { en: 'The developer behind the film', ar: 'المطوّر وراء الفيلم' },
  aboutBody: [
    {
      en: "I'm Khalil, a 27-year-old full-stack developer from Sétif, Algeria. For 3+ years I've built business software that real companies run on every day: SaaS backends, distribution systems, management apps and mobile platforms.",
      ar: 'أنا خليل، مطوّر Full-stack عمري 27 سنة من سطيف، الجزائر. منذ أكثر من 3 سنوات أبني برمجيات أعمال تعمل عليها شركات حقيقية كل يوم: أنظمة SaaS، أنظمة توزيع، تطبيقات تسيير ومنصات للهاتف.',
    },
    {
      en: 'You work with one person from database to deployment. No hand-offs, no lost context, one point of contact who answers in Arabic, French or English.',
      ar: 'تتعامل مع شخص واحد من قاعدة البيانات إلى النشر. بدون وسطاء، بدون ضياع للتفاصيل، ونقطة تواصل واحدة بالعربية أو الفرنسية أو الإنجليزية.',
    },
  ],
  stats: [
    { value: '3+', label: { en: 'years shipping production software', ar: 'سنوات في تطوير برمجيات حقيقية' } },
    { value: '6', label: { en: 'business systems delivered', ar: 'أنظمة أعمال منجزة' } },
    { value: '30', label: { en: 'verified certificates', ar: 'شهادة موثقة' } },
    { value: 'GMT+1', label: { en: 'overlaps Gulf & European hours', ar: 'توقيت يتقاطع مع الخليج وأوروبا' } },
  ],
  promises: [
    { title: { en: 'Written scope & fixed milestones', ar: 'نطاق مكتوب ومراحل واضحة' }, body: { en: 'You know what you get, when, and for how much, before work starts.', ar: 'تعرف ماذا ستستلم، ومتى، وبكم، قبل بدء العمل.' } },
    { title: { en: 'Weekly demos', ar: 'عرض أسبوعي' }, body: { en: 'A working build to click through every week, not a status report.', ar: 'نسخة تعمل تجربها بنفسك كل أسبوع، وليس مجرد تقرير.' } },
    { title: { en: 'Code you own', ar: 'الكود ملكك' }, body: { en: 'Clean, documented, in your repository. Any developer can pick it up.', ar: 'كود نظيف وموثّق في مستودعك، يستطيع أي مطوّر متابعته.' } },
  ],

  workTitle: { en: 'Selected work', ar: 'أعمال مختارة' },
  workLead: { en: 'Systems in production, from university platforms to fuel stations.', ar: 'أنظمة تعمل فعلياً، من المنصات الجامعية إلى محطات الوقود.' },
  visit: { en: 'Visit live site', ar: 'زيارة الموقع' },
  confidential: { en: 'Client work, under NDA', ar: 'عمل لعميل، سرّي' },

  stackTitle: { en: 'What I build, and with what', ar: 'ماذا أبني، وبماذا' },
  servicesTitle: { en: 'Hire me for', ar: 'يمكنك توظيفي لـ' },
  certsLink: { en: 'See all 30 certificates', ar: 'عرض جميع الشهادات (30)' },

  ctaEyebrow: { en: 'git checkout -b your-project', ar: 'git checkout -b your-project' },
  ctaTitle: { en: 'Your project is the next commit.', ar: 'مشروعك هو الإصدار القادم.' },
  ctaBody: {
    en: 'Tell me what you want to build. I reply within 24 hours with questions, a plan, and an honest estimate. The first call is free.',
    ar: 'أخبرني ماذا تريد أن تبني. أرد خلال 24 ساعة بأسئلة وخطة وتقدير صادق. المكالمة الأولى مجانية.',
  },
  ctaButton: { en: 'Message me on WhatsApp', ar: 'راسلني على واتساب' },
  ctaAlt: { en: 'or email', ar: 'أو بالبريد' },
  footer: { en: 'Filmed in Sétif. Built with React, scrubbed by your scroll.', ar: 'صُوّر في سطيف. مبني بـ React، ويتحرك بتمريرك.' },
};

export interface WorkItem {
  id: string;
  name: string;
  tag: L10n;
  summary: L10n;
  stack: string[];
  url?: string;
  confidential?: boolean;
  /** Optional screenshot under /content/work/. Cards fall back to a designed placeholder. */
  image?: string;
  accent: string;
}

export const work: WorkItem[] = [
  {
    id: 'medstore',
    name: 'MedStore',
    tag: { en: 'Platform · Web, desktop & mobile', ar: 'منصة · ويب، حاسوب وهاتف' },
    summary: {
      en: 'University documents & services platform for students in Sétif. One ASP.NET Core backend serving a WPF admin app and a Flutter mobile app, with real-time notifications and cloud file storage.',
      ar: 'منصة وثائق وخدمات جامعية لطلبة سطيف. خادم ASP.NET Core واحد يخدم تطبيق إدارة WPF وتطبيق Flutter للهاتف، مع إشعارات فورية وتخزين سحابي.',
    },
    stack: ['ASP.NET Core', 'PostgreSQL', 'SignalR', 'Cloudflare R2', 'WPF', 'Flutter'],
    url: 'https://medstore-setif.com',
    image: '/content/work/medstore.webp',
    accent: '#E8A55C',
  },
  {
    id: 'distis',
    name: 'DISTIS',
    tag: { en: 'Distribution management · GNT Telecom', ar: 'تسيير التوزيع · GNT Telecom' },
    summary: {
      en: 'Backend for a distribution management system: Clean Architecture REST APIs with JWT, ownership-based authorization, refresh tokens, rate limiting and audit logging.',
      ar: 'خادم لنظام تسيير التوزيع: واجهات REST ببنية نظيفة مع JWT، صلاحيات حسب الملكية، تجديد الجلسات، تحديد المعدل وسجلات التدقيق.',
    },
    stack: ['ASP.NET Core', 'Clean Architecture', 'JWT', 'Swagger'],
    confidential: true,
    image: '/content/work/distis.webp',
    accent: '#B5573A',
  },
  {
    id: 'waqoud',
    name: 'Waqoud',
    tag: { en: 'Fuel station management · Desktop', ar: 'تسيير محطات الوقود · حاسوب' },
    summary: {
      en: 'Windows application that runs daily fuel-station operations, with layered architecture and reliable local data.',
      ar: 'تطبيق ويندوز يسيّر العمليات اليومية لمحطة الوقود، ببنية طبقات وبيانات محلية موثوقة.',
    },
    stack: ['.NET', 'WPF', 'EF Core', 'SQL Server'],
    image: '/content/work/waqoud.webp',
    accent: '#6B7A3A',
  },
  {
    id: 'pm-saas',
    name: 'Project Management SaaS',
    tag: { en: 'SaaS backend · CirtaSoft', ar: 'خادم SaaS ‏· CirtaSoft' },
    summary: {
      en: 'Team backend work on a project-management SaaS: Domain-Driven Design, domain events and RabbitMQ messaging on .NET and PostgreSQL.',
      ar: 'عمل ضمن فريق على خادم منصة SaaS لإدارة المشاريع: تصميم موجّه بالمجال، أحداث المجال ورسائل RabbitMQ على ‎.NET‏ و PostgreSQL.',
    },
    stack: ['.NET', 'DDD', 'RabbitMQ', 'PostgreSQL'],
    confidential: true,
    accent: '#8C7A5B',
  },
  {
    id: 'order-manager',
    name: 'Order Manager Light',
    tag: { en: 'Orders & inventory · Desktop', ar: 'الطلبات والمخزون · حاسوب' },
    summary: {
      en: 'Offline-first order management: client accounts, inventory, orders and payment tracking.',
      ar: 'تسيير الطلبات بدون إنترنت: حسابات العملاء، المخزون، الطلبات وتتبع المدفوعات.',
    },
    stack: ['.NET', 'WPF', 'SQLite'],
    image: '/content/work/order-manager.webp',
    accent: '#A9824E',
  },
];

export const services: { title: L10n; body: L10n }[] = [
  {
    title: { en: 'Web apps & SaaS', ar: 'تطبيقات ويب و SaaS' },
    body: { en: 'From idea to launched product: backend, React front end, auth, payments, admin.', ar: 'من الفكرة إلى منتج منشور: خادم، واجهة React، تسجيل الدخول، الدفع ولوحة الإدارة.' },
  },
  {
    title: { en: 'APIs & backends', ar: 'واجهات برمجية وخوادم' },
    body: { en: 'Secure, documented REST APIs for your mobile app, website or partners.', ar: 'واجهات REST آمنة وموثقة لتطبيقك أو موقعك أو شركائك.' },
  },
  {
    title: { en: 'Business systems', ar: 'أنظمة تسيير' },
    body: { en: 'Inventory, orders, HR & payroll, distribution: software shaped to how you work.', ar: 'مخزون، طلبات، موارد بشرية ورواتب، توزيع: برمجيات على مقاس طريقة عملك.' },
  },
  {
    title: { en: 'Dashboards & admin panels', ar: 'لوحات التحكم والإدارة' },
    body: { en: 'Clear React dashboards that turn your data into decisions.', ar: 'لوحات React واضحة تحوّل بياناتك إلى قرارات.' },
  },
];

export const stack: { group: L10n; items: string[] }[] = [
  { group: { en: 'Backend', ar: 'الخادم' }, items: ['C#', '.NET 8', 'ASP.NET Core', 'EF Core', 'REST', 'SignalR', 'RabbitMQ'] },
  { group: { en: 'Front end', ar: 'الواجهة' }, items: ['React', 'TypeScript', 'HTML / CSS', 'Flutter', 'WPF'] },
  { group: { en: 'Data', ar: 'البيانات' }, items: ['PostgreSQL', 'SQL Server', 'SQLite', 'T-SQL', 'Indexing'] },
  { group: { en: 'Architecture & security', ar: 'البنية والأمان' }, items: ['Clean Architecture', 'DDD', 'SOLID', 'JWT', 'RBAC', 'Rate limiting'] },
  { group: { en: 'Delivery', ar: 'التسليم' }, items: ['Git', 'Docker', 'Swagger', 'Postman', 'Cloudflare R2'] },
];
