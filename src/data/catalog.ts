import {
  ChecklistItem,
  GuideStep,
  ProfileConfig,
  SkillCategory,
  TechSkill,
  TemplateId,
  WidgetTheme,
} from '../types/profile';

export const DEFAULT_AVATAR_URL = '';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Languages',
  'Frontend',
  'Backend',
  'Database',
  'DevOps & Tools',
];

export const TECH_SKILLS: TechSkill[] = [
  // Languages
  { id: 'javascript', name: 'JavaScript', category: 'Languages', logo: 'javascript', color: 'F7DF1E', logoColor: '111827' },
  { id: 'typescript', name: 'TypeScript', category: 'Languages', logo: 'typescript', color: '3178C6', logoColor: 'FFFFFF' },
  { id: 'python', name: 'Python', category: 'Languages', logo: 'python', color: '3776AB', logoColor: 'FFFFFF' },
  { id: 'cpp', name: 'C++', category: 'Languages', logo: 'cplusplus', color: '00599C', logoColor: 'FFFFFF' },
  { id: 'java', name: 'Java', category: 'Languages', logo: 'openjdk', color: 'ED8B00', logoColor: 'FFFFFF' },
  { id: 'go', name: 'Go', category: 'Languages', logo: 'go', color: '00ADD8', logoColor: 'FFFFFF' },
  { id: 'php', name: 'PHP', category: 'Languages', logo: 'php', color: '777BB4', logoColor: 'FFFFFF' },
  { id: 'dart', name: 'Dart', category: 'Languages', logo: 'dart', color: '0175C2', logoColor: 'FFFFFF' },

  // Frontend
  { id: 'react', name: 'React', category: 'Frontend', logo: 'react', color: '20232A', logoColor: '61DAFB' },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', logo: 'nextdotjs', color: '0F172A', logoColor: 'FFFFFF' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', logo: 'tailwindcss', color: '0F172A', logoColor: '38BDF8' },
  { id: 'html5', name: 'HTML5', category: 'Frontend', logo: 'html5', color: 'E34F26', logoColor: 'FFFFFF' },
  { id: 'css3', name: 'CSS3', category: 'Frontend', logo: 'css3', color: '1572B6', logoColor: 'FFFFFF' },
  { id: 'vue', name: 'Vue.js', category: 'Frontend', logo: 'vuedotjs', color: '35495E', logoColor: '4FC08D' },
  { id: 'flutter', name: 'Flutter', category: 'Frontend', logo: 'flutter', color: '02569B', logoColor: 'FFFFFF' },
  { id: 'redux', name: 'Redux', category: 'Frontend', logo: 'redux', color: '764ABC', logoColor: 'FFFFFF' },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'Backend', logo: 'nodedotjs', color: '339933', logoColor: 'FFFFFF' },
  { id: 'express', name: 'Express.js', category: 'Backend', logo: 'express', color: '111827', logoColor: 'FFFFFF' },
  { id: 'nestjs', name: 'NestJS', category: 'Backend', logo: 'nestjs', color: 'E0234E', logoColor: 'FFFFFF' },
  { id: 'django', name: 'Django', category: 'Backend', logo: 'django', color: '092E20', logoColor: 'FFFFFF' },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend', logo: 'fastapi', color: '009688', logoColor: 'FFFFFF' },
  { id: 'laravel', name: 'Laravel', category: 'Backend', logo: 'laravel', color: 'FF2D20', logoColor: 'FFFFFF' },
  { id: 'graphql', name: 'GraphQL', category: 'Backend', logo: 'graphql', color: 'E10098', logoColor: 'FFFFFF' },

  // Database
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database', logo: 'postgresql', color: '336791', logoColor: 'FFFFFF' },
  { id: 'mongodb', name: 'MongoDB', category: 'Database', logo: 'mongodb', color: '47A248', logoColor: 'FFFFFF' },
  { id: 'mysql', name: 'MySQL', category: 'Database', logo: 'mysql', color: '4479A1', logoColor: 'FFFFFF' },
  { id: 'redis', name: 'Redis', category: 'Database', logo: 'redis', color: 'DC382D', logoColor: 'FFFFFF' },
  { id: 'firebase', name: 'Firebase', category: 'Database', logo: 'firebase', color: 'FFCA28', logoColor: '111827' },
  { id: 'prisma', name: 'Prisma', category: 'Database', logo: 'prisma', color: '2D3748', logoColor: 'FFFFFF' },

  // DevOps & Tools
  { id: 'git', name: 'Git', category: 'DevOps & Tools', logo: 'git', color: 'F05032', logoColor: 'FFFFFF' },
  { id: 'docker', name: 'Docker', category: 'DevOps & Tools', logo: 'docker', color: '2496ED', logoColor: 'FFFFFF' },
  { id: 'linux', name: 'Linux', category: 'DevOps & Tools', logo: 'linux', color: '1F2937', logoColor: 'FCC624' },
  { id: 'aws', name: 'AWS', category: 'DevOps & Tools', logo: 'amazonwebservices', color: '232F3E', logoColor: 'FF9900' },
  { id: 'vercel', name: 'Vercel', category: 'DevOps & Tools', logo: 'vercel', color: '000000', logoColor: 'FFFFFF' },
  { id: 'figma', name: 'Figma', category: 'DevOps & Tools', logo: 'figma', color: 'F24E1E', logoColor: 'FFFFFF' },
  { id: 'githubactions', name: 'GitHub Actions', category: 'DevOps & Tools', logo: 'githubactions', color: '2088FF', logoColor: 'FFFFFF' },
];

export const WIDGET_THEMES: { id: WidgetTheme; label: string; bgHex: string; accentHex: string }[] = [
  { id: 'github_dark', label: 'GitHub Dark', bgHex: '#0d1117', accentHex: '#58a6ff' },
  { id: 'default', label: 'GitHub Light', bgHex: '#ffffff', accentHex: '#0f766e' },
  { id: 'tokyonight', label: 'Tokyo Night', bgHex: '#1a1b27', accentHex: '#70a5fd' },
  { id: 'radical', label: 'Radical', bgHex: '#141321', accentHex: '#fe428e' },
  { id: 'slateorange', label: 'Slate Orange', bgHex: '#1e293b', accentHex: '#f97316' },
];

export interface TemplatePreset {
  id: TemplateId;
  nameBn: string;
  nameEn: string;
  taglineBn: string;
  taglineEn: string;
  bestForBn: string;
  bestForEn: string;
  patch: Partial<ProfileConfig>;
}

export const TEMPLATE_PRESETS: TemplatePreset[] = [
  {
    id: 'fullstack',
    nameBn: 'ফুল-স্ট্যাক বিল্ডার (সবচেয়ে জনপ্রিয়)',
    nameEn: 'Full-Stack Builder',
    taglineBn: 'অ্যানিমেটেড টাইপিং হেডার, টেক স্ট্যাক ব্যাজ, প্রজেক্ট টেবিল এবং গিটহাব স্ট্যাটস।',
    taglineEn: 'Typing header, tech stack shields, featured projects table, and live GitHub stats.',
    bestForBn: 'জব সিকার ও ফুল-স্ট্যাক ডেভেলপার',
    bestForEn: 'Job seekers & full-stack engineers',
    patch: {
      templateId: 'fullstack',
      headerStyle: 'typing',
      badgeStyle: 'for-the-badge',
      widgets: {
        showStats: true,
        showTopLangs: true,
        showStreak: true,
        showProfileViews: true,
        theme: 'github_dark',
      },
    },
  },
  {
    id: 'minimal',
    nameBn: 'মিনিমাল ইঞ্জিনিয়ার (ক্লিন ও প্রফেশনাল)',
    nameEn: 'Minimal Engineer',
    taglineBn: 'কোনো ভারী ব্যাজ ছাড়াই পরিষ্কার টেক্সট, প্রজেক্ট লিস্ট ও রিক্রুটার-ফ্রেন্ডলি লেআউট।',
    taglineEn: 'Crisp recruiter-friendly typography, structured highlights, and clean Markdown tables.',
    bestForBn: 'সিনিয়র ইঞ্জিনিয়ার ও টেক রিক্রুটার ফোকাস',
    bestForEn: 'Clean portfolio & engineering recruiters',
    patch: {
      templateId: 'minimal',
      headerStyle: 'clean',
      badgeStyle: 'markdown-list',
      widgets: {
        showStats: false,
        showTopLangs: true,
        showStreak: false,
        showProfileViews: false,
        theme: 'default',
      },
    },
  },
  {
    id: 'opensource',
    nameBn: 'ওপেন-সোর্স ক্রিয়েটর',
    nameEn: 'Open-Source Creator',
    taglineBn: 'ব্যানার হেডার, কন্ট্রিবিউশন স্ট্রিক, টপ ল্যাঙ্গুয়েজ এবং হাইলাইটেড রিপোজিটরি।',
    taglineEn: 'Header banner, streak stats, language breakdown, and open-source highlights.',
    bestForBn: 'প্যাকেজ মেইনটেইনার ও ওপেন-সোর্স কন্ট্রিবিউটর',
    bestForEn: 'Maintainers & open-source contributors',
    patch: {
      templateId: 'opensource',
      headerStyle: 'banner',
      badgeStyle: 'flat-square',
      widgets: {
        showStats: true,
        showTopLangs: true,
        showStreak: true,
        showProfileViews: true,
        theme: 'tokyonight',
      },
    },
  },
  {
    id: 'student',
    nameBn: 'স্টুডেন্ট ও লার্নার রোডম্যাপ',
    nameEn: 'Student & Learner',
    taglineBn: 'বর্তমানে কী শিখছেন, লার্নিং প্রজেক্ট এবং কোডিং গোল সুন্দরভাবে তুলে ধরে।',
    taglineEn: 'Highlights current learning journey, study projects, and developer goals.',
    bestForBn: 'ইউনিভার্সিটি স্টুডেন্ট ও নতুন ডেভেলপার',
    bestForEn: 'CS students & self-taught learners',
    patch: {
      templateId: 'student',
      headerStyle: 'typing',
      badgeStyle: 'flat-square',
      widgets: {
        showStats: true,
        showTopLangs: true,
        showStreak: true,
        showProfileViews: false,
        theme: 'slateorange',
      },
    },
  },
];

export const DEFAULT_PROFILE: ProfileConfig = {
  username: 'developeramjan',
  displayName: 'Ramjan Islam',
  headline: 'Full-Stack Web Developer building fast, accessible web apps',
  location: 'Dhaka, Bangladesh',
  bio: 'Full-Stack Developer focused on React, TypeScript, and Node.js. Turning practical ideas into clean, reliable software.',
  avatarUrl: DEFAULT_AVATAR_URL,
  company: 'Independent Developer',
  templateId: 'fullstack',
  headerStyle: 'typing',
  badgeStyle: 'for-the-badge',
  includeBanglaGreeting: true,
  openToWork: true,
  workingOn: 'GitCraft — a GitHub Profile Studio and interactive web apps',
  learning: 'System Design, PostgreSQL performance, and Docker',
  askMeAbout: 'React, TypeScript, REST APIs, and clean UI architecture',
  funFact: 'I prefer clean documentation over clever one-liners.',
  selectedSkills: [
    'typescript',
    'javascript',
    'react',
    'nextjs',
    'tailwind',
    'nodejs',
    'express',
    'postgresql',
    'mongodb',
    'git',
    'docker',
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'GitCraft Profile Studio',
      description: 'Interactive GitHub profile README builder with live preview and setup checklist.',
      repoUrl: 'https://github.com/developeramjan/gitcraft',
      demoUrl: 'https://developeramjan.github.io/gitcraft',
      stack: 'React, TypeScript, Tailwind CSS',
    },
    {
      id: 'proj-2',
      name: 'TaskFlow Workspace',
      description: 'Collaborative kanban and sprint tracker built for small engineering teams.',
      repoUrl: 'https://github.com/developeramjan/taskflow-workspace',
      demoUrl: '',
      stack: 'React, TypeScript, Node.js, PostgreSQL',
    },
  ],
  widgets: {
    showStats: true,
    showTopLangs: true,
    showStreak: true,
    showProfileViews: true,
    theme: 'github_dark',
  },
  socials: {
    portfolio: 'https://developeramjan.github.io',
    linkedin: 'developeramjan',
    twitter: '',
    facebook: '',
    youtube: '',
    devto: '',
    email: 'hello@example.com',
  },
  publicReposCount: 18,
  followersCount: 42,
  followingCount: 19,
};

export const SETUP_GUIDE_STEPS: GuideStep[] = [
  {
    id: 'step-1',
    number: '01',
    titleBn: 'স্পেশাল প্রোফাইল রিপোজিটরি (username/username) তৈরি করুন',
    titleEn: 'Create Your Special Profile Repository (username/username)',
    summaryBn:
      'গিটহাব প্রোফাইলের একদম উপরে সুন্দর README দেখাতে হলে আপনার ইউজারনেমের সাথে হুবহু মিল রেখে একটি পাবলিক রিপোজিটরি খুলতে হয়।',
    summaryEn:
      'GitHub displays a README right on your profile overview when you create a public repository with the exact same name as your GitHub username.',
    actionsBn: [
      'GitHub-এ লগইন করে উপরের ডানদিকে "+" বাটন থেকে "New repository" ক্লিক করুন।',
      'Repository name ঘরে আপনার GitHub username হুবহু লিখুন (বড়/ছোট হাতের অক্ষরসহ)।',
      'নিচে সবুজ রঙের "You found a secret!" মেসেজ দেখতে পাবেন।',
      'Visibility অবশ্যই "Public" রাখুন এবং "Add a README file" টিক দিন।',
      '"Create repository" বাটনে ক্লিক করুন।',
    ],
    actionsEn: [
      'Sign in to GitHub, click "+" in the top-right corner, and choose "New repository".',
      'Enter your exact GitHub username as the Repository name.',
      'Confirm the green "You found a secret!" callout appears below the input.',
      'Set visibility to "Public" and check "Add a README file".',
      'Click "Create repository".',
    ],
    tipBn:
      'রিপোজিটরি Private রাখলে প্রোফাইলে README দেখাবে না — তাই অবশ্যই Public সিলেক্ট করবেন।',
    tipEn:
      'If the repository is Private, visitors will not see your profile README—always keep it Public.',
    externalUrlTemplate: 'https://github.com/new',
    externalLabelBn: 'GitHub New Repository খুলুন',
    externalLabelEn: 'Open GitHub New Repository',
  },
  {
    id: 'step-2',
    number: '02',
    titleBn: 'প্রোফাইল ছবি, বায়ো এবং সোশ্যাল লিংক সাজান',
    titleEn: 'Polish Your Avatar, Bio, Status, and Social Links',
    summaryBn:
      'যেকোনো রিক্রুটার বা ডেভেলপার আপনার প্রোফাইলে ঢুকে প্রথমেই বাম পাশের সাইডবারটি দেখেন। এটি পরিষ্কার ও বিশ্বাসযোগ্য হওয়া জরুরি।',
    summaryEn:
      'Recruiters and collaborators inspect your left profile sidebar first. Keep it clear, human, and easy to verify.',
    actionsBn: [
      'GitHub Settings → Public Profile-এ যান।',
      'একটি পরিষ্কার, আলোকিত প্রোফাইল ছবি দিন (অস্পষ্ট বা এনিমে/লোগো ছবি এড়িয়ে চলুন)।',
      'Name ঘরে আপনার আসল নাম লিখুন এবং Bio-তে ১-২ লাইনে আপনার রোল ও মূল টেকনোলজি লিখুন।',
      'Website/Portfolio লিংক এবং LinkedIn / Facebook / X সোশ্যাল লিংক (সর্বোচ্চ ৪টি) যোগ করুন।',
      'লোকেশন (যেমন: Dhaka, Bangladesh) এবং "Save" ক্লিক করুন।',
    ],
    actionsEn: [
      'Go to GitHub Settings → Public Profile.',
      'Upload a crisp, well-lit headshot photo (avoid blurry or empty default identicons).',
      'Add your real Name and a concise 1–2 line Bio stating your role and primary stack.',
      'Add your Portfolio URL and up to 4 Social Links (LinkedIn, X, website, etc.).',
      'Set your Location and click "Update profile".',
    ],
    tipBn:
      'ভালো বায়ো উদাহরণ: "Full-Stack Developer (React, TypeScript, Node.js) • Building practical web apps • Open to opportunities"',
    tipEn:
      'Strong bio formula: "[Role] ([Top 3 Tech]) • [What you build] • [Availability]"',
    externalUrlTemplate: 'https://github.com/settings/profile',
    externalLabelBn: 'GitHub Profile Settings খুলুন',
    externalLabelEn: 'Open GitHub Profile Settings',
  },
  {
    id: 'step-3',
    number: '03',
    titleBn: 'তৈরি করা README.md কোডটি রিপোজিটরিতে বসান',
    titleEn: 'Paste & Commit Your Generated README.md',
    summaryBn:
      'এই স্টুডিওর "Profile Builder" ট্যাব থেকে আপনার সাজানো Markdown কোডটি কপি করুন অথবা README.md ফাইল ডাউনলোড করে GitHub-এ আপলোড করুন।',
    summaryEn:
      'Copy the generated Markdown from the Profile Builder tab (or download README.md) and commit it to your special profile repository.',
    actionsBn: [
      'সহজ উপায় (ব্রাউজার থেকে): আপনার স্পেশাল রিপোজিটরিতে README.md ফাইলের ডানদিকের পেন্সিল (Edit) আইকনে ক্লিক করুন।',
      'আগের লেখা মুছে দিয়ে এখানে তৈরি করা Markdown কোডটি Paste করুন।',
      'উপরে "Preview" ট্যাবে ক্লিক করে দেখে নিন সব ঠিকমতো দেখাচ্ছে কি না।',
      '"Commit changes..." বাটনে ক্লিক করে সেভ করুন — সাথে সাথেই আপনার প্রোফাইল সেজে যাবে!',
      'অথবা নিচের Git কমান্ড ব্যবহার করে টার্মিনাল থেকেও Push করতে পারেন।',
    ],
    actionsEn: [
      'Fastest way (Browser): Open README.md in your special repo and click the Edit (pencil) icon.',
      'Replace the template text with the Markdown copied from GitCraft.',
      'Click the "Preview" tab on GitHub to verify headings, badges, and widgets.',
      'Click "Commit changes..." to publish immediately to your profile.',
      'Alternatively, push from your terminal using the commands below.',
    ],
    tipBn:
      'GitHub Stats কার্ড লোড হতে প্রথমবার ৫-১০ সেকেন্ড লাগতে পারে — একবার পেজ রিলোড করলেই ঠিক হয়ে যাবে।',
    tipEn:
      'Stats SVG cards can take a few seconds to render the first time—refresh once if a card is still warming up.',
    includeGitCommands: true,
  },
  {
    id: 'step-4',
    number: '04',
    titleBn: 'সেরা ৪-৬টি প্রজেক্ট Pin করুন এবং রিপো সাজান',
    titleEn: 'Pin Your Top 4–6 Repositories & Upgrade Their READMEs',
    summaryBn:
      'সুন্দর প্রোফাইল README-র পরেই সবাই আপনার Pinned Repositories চেক করে। খালি বা টেস্ট রিপোজিটরি পিন করবেন না।',
    summaryEn:
      'Right below your profile README sits your Pinned Repositories grid. Curate your strongest 4–6 projects instead of leaving defaults.',
    actionsBn: [
      'প্রোফাইল পেজে "Customize your pins" লিংকে ক্লিক করে আপনার সেরা ৪ থেকে ৬টি কাজ করা প্রজেক্ট সিলেক্ট করুন।',
      'প্রতিটি পিন করা রিপোজিটরির ডানদিকে "About" গিয়ার আইকনে ক্লিক করে ১ লাইনের পরিষ্কার Description, Live Demo URL এবং ৪-৬টি Topic ট্যাগ (যেমন: react, typescript, nodejs) যোগ করুন।',
      'প্রতিটি প্রজেক্টের README.md ফাইলে অন্তত ১টি স্ক্রিনশট, ফিচার লিস্ট, এবং কীভাবে রান করতে হয় তা লিখে দিন।',
      'অপ্রয়োজনীয় বা পুরোনো টেস্ট রিপোগুলো Archive বা Private করে রাখুন।',
    ],
    actionsEn: [
      'Click "Customize your pins" on your profile overview and select your 4–6 strongest repositories.',
      'For each pinned repo, edit "About" to add a 1-line Description, Live Demo link, and 4–6 Topic tags.',
      'Ensure each pinned repo README has a screenshot, key features, tech stack, and setup instructions.',
      'Archive or make private any half-finished practice or scratch repositories.',
    ],
    tipBn:
      'কোনো রিপোজিটরির Settings → Social preview-তে একটি ১২৮০×৬৪০ প্রিভিউ ছবি দিলে লিংক শেয়ার করার সময় প্রফেশনাল দেখায়।',
    tipEn:
      'Upload a 1280×640 Social Preview image under Repo Settings → General so shared links look sharp on LinkedIn and X.',
  },
  {
    id: 'step-5',
    number: '05',
    titleBn: 'নিয়মিত কন্ট্রিবিউশন ও ক্লিন কমিট হিস্ট্রি বজায় রাখুন',
    titleEn: 'Keep Your Contribution Graph Active & Commit History Clean',
    summaryBn:
      'প্রোফাইল শুধু একবার সাজালেই হবে না — নিয়মিত বাস্তব কোড কমিট, পরিষ্কার কমিট মেসেজ এবং অর্গানাইজড রিপোজিটরি আপনার প্রোফাইলকে জীবন্ত রাখে।',
    summaryEn:
      'Consistent real commits, clear commit messages, and clean repository hygiene turn a good GitHub profile into a career asset.',
    actionsBn: [
      'সপ্তাহে অন্তত ৩-৪ দিন বাস্তব প্রজেক্ট বা লার্নিং কোড কমিট করার অভ্যাস করুন।',
      '"update", "fix" না লিখে অর্থবহ কমিট মেসেজ লিখুন (যেমন: "feat: add user search filter")।',
      'প্রজেক্টে .gitignore ও LICENSE (যেমন MIT) ফাইল রাখুন যাতে node_modules বা .env কখনো পুশ না হয়।',
      'প্রতি মাসে একবার আপনার প্রোফাইল README-তে নতুন শেখা স্কিল ও নতুন প্রজেক্ট আপডেট করুন।',
    ],
    actionsEn: [
      'Build a steady cadence of real commits across personal projects or open-source issues.',
      'Write meaningful commit messages (e.g., "feat: add search debounce") instead of "update" or "fix".',
      'Include a proper .gitignore and MIT LICENSE so secrets or build artifacts never leak.',
      'Refresh your profile README once a month with new projects and skills.',
    ],
    tipBn:
      'যদি লোকাল গিটে কমিট করার পর সবুজ বক্স না আসে, চেক করুন আপনার git config user.email আর GitHub-এর ইমেইল একই কি না।',
    tipEn:
      'If commits are not showing on your green graph, verify `git config user.email` matches your verified GitHub account email.',
  },
  {
    id: 'step-6',
    number: '06',
    titleBn: 'GitHub Pages দিয়ে আপনার অ্যাপ ফ্রিতে লাইভ হোস্ট করুন',
    titleEn: 'Host Your Web App Live for Free with GitHub Pages',
    summaryBn:
      'এই প্রজেক্টটিতে আগে থেকেই GitHub Actions ডিপ্লয় ফাইল (.github/workflows/deploy.yml) যুক্ত করা আছে — রিপোজিটরিতে পুশ করে GitHub Pages চালু করলেই লাইভ লিংক পেয়ে যাবেন।',
    summaryEn:
      'This project already includes an automatic GitHub Pages workflow (.github/workflows/deploy.yml). Push the repository and turn on Pages to get a live URL.',
    actionsBn: [
      'প্রজেক্টটি আপনার GitHub অ্যাকাউন্টে (যেমন: developeramjan) একটি Public রিপোজিটরিতে Push করুন।',
      'রিপোজিটরির Settings → Pages মেনুতে যান।',
      '"Build and deployment" সেকশনে Source হিসেবে "GitHub Actions" সিলেক্ট করুন (নিচের Static HTML বা Jekyll-এ Configure ক্লিক করবেন না)।',
      'Actions ট্যাবে "Deploy to GitHub Pages" সবুজ টিক দেখালেই https://username.github.io/repo-name লিংকে অ্যাপটি লাইভ চলবে!',
    ],
    actionsEn: [
      'Push this project to a Public repository under your GitHub account.',
      'Open Repository Settings → Pages.',
      'Under "Build and deployment", select "GitHub Actions" as the Source (do not click Configure on Static HTML or Jekyll).',
      'Once "Deploy to GitHub Pages" shows a green check in Actions, open https://username.github.io/repo-name.',
    ],
    tipBn:
      'রিপোজিটরির নাম আপনার username.github.io রাখলে সরাসরি https://username.github.io লিংকেই মূল ওয়েবসাইট হিসেবে লাইভ হবে।',
    tipEn:
      'Name the repository username.github.io to publish directly at your root https://username.github.io URL.',
  },
];

export const PROFILE_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-special-repo',
    stepNumber: '01',
    titleBn: 'username/username পাবলিক রিপোজিটরি তৈরি করেছি',
    titleEn: 'Created public username/username repository',
    detailBn: 'নিজের ইউজারনেমের নামে পাবলিক রিপো + README.md তৈরি করা হয়েছে।',
    detailEn: 'Public repository matching exact GitHub username initialized with README.md.',
  },
  {
    id: 'chk-avatar',
    stepNumber: '02',
    titleBn: 'পরিষ্কার প্রোফাইল ছবি আপলোড করেছি',
    titleEn: 'Uploaded a clear profile headshot',
    detailBn: 'স্পষ্ট ও প্রফেশনাল প্রোফাইল পিকচার সেট করা হয়েছে।',
    detailEn: 'Sharp, well-lit personal photo added to GitHub profile.',
  },
  {
    id: 'chk-bio',
    stepNumber: '02',
    titleBn: 'নাম, বায়ো ও লোকেশন আপডেট করেছি',
    titleEn: 'Updated real name, bio, and location',
    detailBn: 'কী কাজ করেন ও মূল টেক স্ট্যাক বায়োতে লেখা হয়েছে।',
    detailEn: 'Sidebar bio clearly states role, core stack, and location.',
  },
  {
    id: 'chk-socials',
    stepNumber: '02',
    titleBn: 'পোর্টফোলিও ও LinkedIn/সোশ্যাল লিংক দিয়েছি',
    titleEn: 'Added portfolio and social links',
    detailBn: 'GitHub সাইডবার ও README দুই জায়গাতেই যোগাযোগের লিংক আছে।',
    detailEn: 'Portfolio, LinkedIn, and email links added to profile settings.',
  },
  {
    id: 'chk-readme-paste',
    stepNumber: '03',
    titleBn: 'সাজানো README.md কোডটি Commit করেছি',
    titleEn: 'Committed custom README.md to profile repo',
    detailBn: 'GitCraft থেকে তৈরি Markdown প্রোফাইলে লাইভ করা হয়েছে।',
    detailEn: 'Generated Markdown pasted and committed to main branch.',
  },
  {
    id: 'chk-widgets-check',
    stepNumber: '03',
    titleBn: 'ব্যাজ ও GitHub Stats কার্ড ঠিকমতো লোড হচ্ছে যাচাই করেছি',
    titleEn: 'Verified badges and stats cards render cleanly',
    detailBn: 'প্রোফাইল পেজ ওপেন করে কোনো ভাঙা ছবি বা ভুল ইউজারনেম নেই নিশ্চিত করেছি।',
    detailEn: 'Checked live GitHub profile to confirm zero broken images or typos.',
  },
  {
    id: 'chk-pins',
    stepNumber: '04',
    titleBn: 'সেরা ৪-৬টি রিপোজিটরি Pin করেছি',
    titleEn: 'Pinned top 4–6 showcase repositories',
    detailBn: 'সবচেয়ে শক্তিশালী প্রজেক্টগুলো "Customize your pins"-এ সিলেক্ট করা হয়েছে।',
    detailEn: 'Selected best projects in "Customize your pins" on profile overview.',
  },
  {
    id: 'chk-repo-about',
    stepNumber: '04',
    titleBn: 'পিন করা রিপোগুলোতে Description, Live URL ও Topics দিয়েছি',
    titleEn: 'Added Description, Live URL, and Topics to pinned repos',
    detailBn: 'প্রতিটি পিন করা প্রজেক্টের About সেকশন পূরণ করা হয়েছে।',
    detailEn: 'Every pinned repository has a concise description, demo link, and topic tags.',
  },
  {
    id: 'chk-repo-screenshots',
    stepNumber: '04',
    titleBn: 'প্রজেক্টগুলোর README-তে স্ক্রিনশট যোগ করেছি',
    titleEn: 'Added screenshots to pinned project READMEs',
    detailBn: 'কোড না দেখেই ভিজিটর যেন প্রজেক্টের UI বুঝতে পারে।',
    detailEn: 'Each pinned project README includes visual previews and setup steps.',
  },
  {
    id: 'chk-cleanup',
    stepNumber: '04',
    titleBn: 'খালি বা অপ্রয়োজনীয় টেস্ট রিপো Archive/Private করেছি',
    titleEn: 'Archived or hid empty/test repositories',
    detailBn: 'প্রোফাইলের রিপোজিটরি লিস্ট পরিষ্কার রাখা হয়েছে।',
    detailEn: 'Cleaned up scratch repos so real work stands out.',
  },
  {
    id: 'chk-git-email',
    stepNumber: '05',
    titleBn: 'লোকাল Git email ও GitHub email মিলিয়ে দেখেছি',
    titleEn: 'Verified local Git email matches GitHub account',
    detailBn: 'যাতে প্রতিটি কমিট Contribution Graph-এ সবুজ বক্স হিসেবে যুক্ত হয়।',
    detailEn: 'Ensured `git config user.email` matches GitHub so green squares count.',
  },
  {
    id: 'chk-security',
    stepNumber: '05',
    titleBn: '.env বা API Key যাতে কোথাও পুশ না হয় চেক করেছি',
    titleEn: 'Checked .gitignore so secrets never leak',
    detailBn: 'কোনো পাবলিক রিপোতে পাসওয়ার্ড বা API কী নেই নিশ্চিত করেছি।',
    detailEn: 'Verified no private tokens or .env files exist in public repos.',
  },
];
