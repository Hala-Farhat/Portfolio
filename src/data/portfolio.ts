export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewImage: string;
  featured: boolean;
}

export interface SkillItem {
  name: string;
  level: number;
}

export const DEFAULT_PROJECT_IMAGE = '/assets/projects/default.svg';

export const personalInfo = {
  name: 'Hala Farhat',
  title: 'Full-Stack Developer',
  subtitle: 'Scrum Leader · QA Engineer',
  location: 'Gaza, Palestine',
  email: 'halafarhat446@gmail.com',
  github: 'https://github.com/Hala-Farhat',
  linkedin: 'https://www.linkedin.com/in/hala-farhat-73775b286/',
  cvUrl:
    'https://docs.google.com/document/d/14blVUdjFyHLAlAA5fXUp7i9865PKhYmE/edit?usp=sharing&ouid=106399388789370386480&rtpof=true&sd=true',
  degree: 'B.S. in Information Technology',
  major: 'Software Development',
  gpa: '89.26',
  university: 'Islamic University of Gaza',
  educationYears: 'Sep 2022 – Nov 2025',
  summary:
    'Results-oriented Full-Stack Developer with 2+ years of hands-on experience building web and mobile applications from concept to deployment. Skilled in React, Node.js, Laravel, SQL/NoSQL databases, API development, and AI integrations.',
  homeIntro:
    "Hey there! I'm Hala — I build full-stack products with heart, clean code, and a sprinkle of sketchbook charm.",
  typingLines: [
    'Full-Stack Developer ✨',
    'Scrum Leader · QA Engineer',
    'React · Node.js · Laravel',
    'Python · MongoDB · PostgreSQL',
    'AI integrations & real products 🚀',
  ],
  about: `I'm Hala — a passionate Full-Stack Developer who loves turning ideas into beautiful, functional web experiences. With 2+ years shipping real products, I work across React, Node.js, Express, Laravel, and both SQL and NoSQL databases.`,
  aboutStory: `From interning at Webura and Delivery Accountant Gaza to leading sprints at Faseelah Development, I've grown into a developer who cares about quality, teamwork, and impact. I also founded Sutoor — a volunteer initiative serving 1,500+ students in Gaza — because building for people matters as much as building with code.`,
  aboutNotes: [
    '✨ Full-Stack Developer',
    '⚛️ React · Node.js · Laravel',
    '🐍 Python · PHP · Java',
    '🗄️ MySQL · MongoDB · PostgreSQL',
    '🤖 AI + Firebase integrations',
    '🏆 2nd Place — National Techathon',
  ],
};

export const skills: Record<string, SkillItem[]> = {
  frontend: [
    { name: 'React', level: 92 },
    { name: 'TypeScript', level: 88 },
    { name: 'HTML5 & CSS3', level: 90 },
    { name: 'Tailwind CSS', level: 85 },
    { name: 'PWA', level: 80 },
  ],
  backend: [
    { name: 'Node.js & Express', level: 90 },
    { name: 'Laravel', level: 82 },
    { name: 'Python', level: 78 },
    { name: 'Java', level: 75 },
    { name: 'REST & WebSocket APIs', level: 88 },
  ],
  database: [
    { name: 'MySQL', level: 86 },
    { name: 'MongoDB', level: 84 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'Firebase', level: 85 },
  ],
  tools: [
    { name: 'Git & GitHub', level: 92 },
    { name: 'Agile / Scrum', level: 90 },
    { name: 'QA Testing', level: 85 },
    { name: 'Vite · Postman · Figma', level: 82 },
  ],
};

export const experience = [
  {
    year: 'Jul 2025 – Present',
    title: 'Scrum Leader, QA Engineer & Full-Stack Developer — Faseelah',
    detail:
      'Lead Agile processes for AI-powered apps, develop full-stack features and APIs, and design QA testing plans — reducing sprint delivery time by 20%.',
    emoji: '💻',
  },
  {
    year: 'Feb – May 2025',
    title: 'Full-Stack Developer Intern — Webura',
    detail:
      'Engineered features across 3+ web/mobile apps with React, Node.js, and MySQL. Contributed to sprint planning, code reviews, and responsive UI + REST API integrations.',
    emoji: '🌐',
  },
  {
    year: 'Aug – Oct 2023',
    title: 'Backend Developer Intern — Delivery Accountant Gaza',
    detail:
      'Built backend systems and SQL schemas for an electronic accounting platform. Optimized queries and API endpoints for invoicing, receipts, and store management.',
    emoji: '⚙️',
  },
  {
    year: 'May 2025 – Present',
    title: 'Founder & Team Director — Sutoor Initiative',
    detail:
      'Founded a volunteer educational initiative serving 1,500+ registered students — printing support, Quran programs, psychological workshops, and community events.',
    emoji: '🌟',
  },
  {
    year: 'Jan 2023 – Nov 2025',
    title: 'Organizing Committee & MC — University Technology Club (IUG)',
    detail:
      'Co-organized hackathons and tech events as Master of Ceremonies. Mentored students in LinkedIn, AI-assisted web dev, and professional skills.',
    emoji: '🎤',
  },
  {
    year: '2023 – 2024',
    title: 'Organizing Team — Hult Prize @ IUG',
    detail:
      'Helped organize the on-campus Hult Prize competition — logistics, judging panels, and participant experience.',
    emoji: '🏆',
  },
  {
    year: 'Mar – Oct 2025',
    title: 'Project Management Volunteer — Wahat Initiative',
    detail:
      'Supported project management workshops and ideation sessions for student-led technology projects at a free co-working space.',
    emoji: '🤝',
  },
  {
    year: 'Awards',
    title: '2nd Place — National Techathon (Cash Click)',
    detail:
      'Developed Cash Click, a desktop accounting app for small stores — competing against university teams across Palestine. Also: 8th Place Arab Reading Challenge (Palestine).',
    emoji: '🥈',
  },
  {
    year: 'Education',
    title: personalInfo.degree,
    detail: `${personalInfo.university} · ${personalInfo.educationYears} · GPA ${personalInfo.gpa}`,
    emoji: '🎓',
  },
];

export const defaultProjects: Project[] = [
  {
    id: 'lexilearn',
    name: 'LexiLearn',
    description:
      'AI-powered language learning platform with real-time Gemini grammar correction, speech recognition, WebSocket live communication, progress analytics, and offline PWA support.',
    techStack: ['React', 'Express.js', 'PostgreSQL', 'Gemini AI', 'Socket.io', 'PWA'],
    githubUrl: 'https://github.com/FarahWaseem/lexi-learn',
    previewImage: '/assets/projects/lexilearn-mockup.png',
    featured: true,
  },
  {
    id: 'khabeer',
    name: 'Khabeer',
    description:
      'AI-powered home services platform connecting customers with service providers through a modern, responsive experience with Firebase integrations.',
    techStack: ['React', 'TypeScript', 'Firebase'],
    githubUrl: 'https://github.com/Hala-Farhat/Khabeer-website',
    liveUrl: 'https://khabeerapp.com',
    previewImage: '/assets/projects/khabeer-mockup.png',
    featured: true,
  },
  {
    id: 'khabeer-admin',
    name: 'Khabeer Admin Dashboard',
    description:
      'Full-stack admin dashboard for managing users, bookings, and platform operations — with backend APIs, database integrations, and analytics.',
    techStack: ['React', 'Node.js', 'Express.js', 'MySQL', 'Firebase'],
    githubUrl: 'https://github.com/Hala-Farhat/AdminDashboard',
    liveUrl: 'https://admin.khabeerapp.com',
    previewImage: '/assets/projects/khabeer-admin-mockup.png',
    featured: true,
  },
  {
    id: 'sutoor',
    name: 'Sutoor Initiative Website',
    description:
      'Bilingual (Arabic/English, RTL) website for the Sutoor Initiative — impact gallery, donation integration, and real-time statistics serving thousands of visitors.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Firebase'],
    githubUrl: 'https://github.com/Hala-Farhat/Sutoor-Website',
    liveUrl: 'https://sutoor.web.app',
    previewImage: '/assets/projects/sutoor-mockup.png',
    featured: true,
  },
  {
    id: 'agile',
    name: 'Agile Solutions Consultants',
    description:
      'Professional corporate website showcasing Agile consulting, training, and transformation services with accessible, high-performance UI.',
    techStack: ['React', 'Vite'],
    githubUrl: 'https://github.com/Hala-Farhat/agile-solution-website',
    liveUrl: 'https://agilesolutionsconsultants.net',
    previewImage: '/assets/projects/agile-mockup.png',
    featured: true,
  },
  {
    id: 'cloud-docs',
    name: 'Cloud Docs Analytics',
    description:
      'Cloud document intelligence system connecting to Google Drive — auto-classifies PDFs/Word docs, keyword search with highlights, and analytics reports.',
    techStack: ['Python', 'Google Drive API'],
    githubUrl: 'https://github.com/Hala-Farhat/cloud-docs-analytics',
    previewImage: '/assets/projects/cloud-docs-mockup.png',
    featured: true,
  },
  {
    id: 'cash-click',
    name: 'Cash Click',
    description:
      'Desktop application for business financial operations — vouchers, checks, invoicing, and small-store accounting. Awarded 2nd place at National Techathon.',
    techStack: ['C#', 'XAML', 'Desktop App'],
    previewImage: '/assets/projects/cash-click-mockup.png',
    featured: true,
  },
  {
    id: 'whatsapp-sender',
    name: 'WhatsApp Excel Sender',
    description:
      'Automated messaging system for student announcements via WhatsApp — Excel contact management, message tracking, and delivery status reporting.',
    techStack: ['Node.js', 'WhatsApp Web.js', 'Excel Automation'],
    githubUrl: 'https://github.com/Hala-Farhat/whatsapp-excel-sender',
    previewImage: '/assets/projects/whatsapp-mockup.png',
    featured: false,
  },
  {
    id: 'expenses',
    name: 'Personal Expense Management',
    description:
      'RESTful web app to track and categorize personal expenses with analytics dashboards and reporting features.',
    techStack: ['Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/Hala-Farhat/ManagePersonalExpenses',
    previewImage: '/assets/projects/expenses-mockup.png',
    featured: false,
  },
];

export const bookSections = [
  { id: 'cover', label: 'Cover', emoji: '📌' },
  { id: 'about', label: 'About Me', emoji: '👩‍💻' },
  { id: 'skills', label: 'Skills', emoji: '🧠' },
  { id: 'projects', label: 'Projects', emoji: '🚀' },
  { id: 'experience', label: 'Experience', emoji: '🏆' },
  { id: 'contact', label: 'Contact', emoji: '📬' },
] as const;
