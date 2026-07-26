export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Work", path: "/work" },
  { label: "Blog", path: "/blog" },
  { label: "Guestbook", path: "/guestbook" },
  { label: "Contact", path: "/contact" },
];

export const SOCIALS = [
  { label: "GitHub", url: "https://github.com/techwithanirudh", icon: "Github" },
  { label: "X", url: "https://x.com/AnirudhWith", icon: "Twitter" },
  { label: "LinkedIn", url: "https://linkedin.com/in/anirudhsriram", icon: "Linkedin" },
  { label: "YouTube", url: "https://youtube.com/@techwithanirudh", icon: "Youtube" },
  { label: "Email", url: "mailto:hi@techwithanirudh.com", icon: "Mail" },
];

export const SKILLS = [
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "shadcn/ui", category: "Frontend" },
  { name: "Radix UI", category: "Frontend" },
  { name: "Framer Motion", category: "Frontend" },
  { name: "TanStack", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Bun", category: "Backend" },
  { name: "tRPC", category: "Backend" },
  { name: "Drizzle", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Redis", category: "Backend" },
  { name: "Git", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "Figma", category: "Design" },
  { name: "Claude", category: "AI" },
  { name: "Cursor", category: "AI" },
  { name: "OpenCV", category: "AI" },
];

export const EXPERTISE = [
  {
    title: "Web Development",
    description: "Building modern web apps with Next.js, React, TypeScript, and UI frameworks.",
    icon: "Globe",
  },
  {
    title: "AI & Machine Learning",
    description: "Exploring AI features with Python, OpenCV, and LLMs.",
    icon: "Brain",
  },
  {
    title: "Full Stack Development",
    description: "Creating end-to-end solutions with Node.js, TypeScript, databases, and cloud technologies.",
    icon: "Layers",
  },
];

export const PROJECTS = [
  {
    title: "Portfolio",
    description: "Next.js portfolio powered by Fumadocs MDX content, typed metadata, and a lightweight contact pipeline.",
    tags: ["Next.js", "TypeScript", "MDX"],
    url: "https://www.techwithanirudh.com",
    github: "https://github.com/techwithanirudh/portfolio",
    featured: true,
  },
  {
    title: "Shadcn Portfolio",
    description: "TurboRepo-based Next.js 15 portfolio template with shadcn/ui, MDX, and Framer Motion.",
    tags: ["Next.js", "shadcn/ui", "TurboRepo"],
    url: "https://shadcn-portfolio.techwithanirudh.com",
    github: "https://github.com/techwithanirudh/shadcn-portfolio",
    featured: true,
  },
  {
    title: "Coolify Tweaks",
    description: "TurboRepo monorepo shipping a Stylus userstyle, Nitro API, and docs site for Coolify UI refinements.",
    tags: ["Nitro", "Stylus", "TurboRepo"],
    url: "https://coolify-tweaks.techwithanirudh.com",
    github: "https://github.com/techwithanirudh/coolify-tweaks",
    featured: true,
  },
  {
    title: "Shadcn SaaS Landing",
    description: "Next.js landing template with Fumadocs docs pipeline, Drizzle database hooks, and shadcn/ui components.",
    tags: ["Next.js", "Drizzle", "shadcn/ui"],
    url: "https://shadcn-saas.techwithanirudh.com",
    github: "https://github.com/techwithanirudh/shadcn-saas-landing",
    featured: false,
  },
  {
    title: "Discord AI Bot",
    description: "Bun-powered Discord bot with Vercel AI SDK integrations, voice support, and modular tooling.",
    tags: ["Bun", "Discord", "AI SDK"],
    url: "https://github.com/techwithanirudh/gork",
    github: "https://github.com/techwithanirudh/gork",
    featured: false,
  },
  {
    title: "Speaking Meeting Bot",
    description: "FastAPI + Pipecat meeting bots with real-time WebSocket audio and persona-driven behaviors.",
    tags: ["FastAPI", "Pipecat", "WebSocket"],
    url: "https://github.com/techwithanirudh/speaking-meeting-bot",
    github: "https://github.com/techwithanirudh/speaking-meeting-bot",
    featured: false,
  },
  {
    title: "Gorkie",
    description: "A Slack bot evolved into a safe code-running assistant with sandboxed execution.",
    tags: ["Slack", "E2B", "OpenAI"],
    url: "https://github.com/techwithanirudh/gorkie",
    github: "https://github.com/techwithanirudh/gorkie",
    featured: true,
  },
  {
    title: "AI Tutor",
    description: "Open-source AI tutoring platform built with modern web technologies.",
    tags: ["Next.js", "AI", "Education"],
    url: "https://github.com/techwithanirudh/ai-tutor",
    github: "https://github.com/techwithanirudh/ai-tutor",
    featured: false,
  },
  {
    title: "EV3 AI",
    description: "AI experiments with Lego Mindstorms EV3 — bridging robotics and machine learning.",
    tags: ["Python", "OpenCV", "Robotics"],
    url: "https://github.com/techwithanirudh/ev3-ai",
    github: "https://github.com/techwithanirudh/ev3-ai",
    featured: false,
  },
];

export const TESTIMONIALS = [
  {
    quote: "Some say 10x developers do not exist. I have met several, of which Anirudh. Not only did he work really fast and well, he foresaw limitations and implemented ingenious solutions. Most impressive was his ability to quickly master things he didn't know.",
    author: "Lazare Rossilion",
    role: "Engineering Lead",
  },
  {
    quote: "Congratulations on creating a very professional looking utility. Great job! The attention to detail and quality of execution is outstanding.",
    author: "Vivek Ganesan",
    role: "Product Manager",
  },
  {
    quote: "Hey! This is amazing! Demo looks awesome! The implementation is clean and the user experience is smooth. Looking forward to seeing more work.",
    author: "Karuppiah N",
    role: "Developer Advocate",
  },
];

export const BLOG_POSTS = [
  {
    title: "How We Taught a Slack Bot to Run Code (Safely-ish)",
    excerpt: "How we evolved Gorkie from a simple Slack helper into a safe code-running assistant, migrating from Vercel Sandboxes to E2B and finally to a persistence-first Daytona runtime.",
    date: "Wed Feb 25 2026",
    tags: ["ai", "infrastructure"],
    slug: "gorkie-sandboxes",
    authors: ["Anirudh & Devarsh"],
  },
  {
    title: "My VSCode Setup",
    excerpt: "A custom UI-styled VS Code setup, with links to my real config. From themes to extensions, here's how I craft my development environment.",
    date: "Wed Feb 25 2026",
    tags: ["setup", "tools"],
    slug: "vscode-setup",
    authors: ["Anirudh"],
  },
  {
    title: "Hello World",
    excerpt: "This first blog post marks the start of a new journey in sharing ideas, learnings, and experiences. It sets the tone for curiosity, creativity, and personal growth.",
    date: "Fri May 09 2025",
    tags: ["intro", "learning"],
    slug: "hello-world",
    authors: ["Anirudh"],
  },
];

export const TIMELINE = [
  {
    year: "2020",
    title: "Started Coding",
    description: "Began tinkering with Lego Mindstorms and discovered the joy of building things with code.",
  },
  {
    year: "2021",
    title: "First Open Source Projects",
    description: "Published AniMakeCode, AniShorten, and other early experiments on GitHub.",
  },
  {
    year: "2022",
    title: "Web Development Journey",
    description: "Dove deep into React, Next.js, and TypeScript. Built the first version of my portfolio.",
  },
  {
    year: "2023",
    title: "AI & ML Exploration",
    description: "Started experimenting with LLMs, OpenCV, and AI-powered applications.",
  },
  {
    year: "2024",
    title: "Design Engineering",
    description: "Merged design and development skills to create polished, user-centric web experiences.",
  },
  {
    year: "2025",
    title: "Gorkie & Beyond",
    description: "Co-created Gorkie, a Slack bot with safe code execution. 4,063+ contributions this year.",
  },
];

export const GUESTBOOK_ENTRIES = [
  { name: "Devarsh", message: "Anirudh builds faster than I can think. Gorkie wouldn't exist without him.", date: "2025-07-20" },
  { name: "Lazare", message: "The 10x developer is real. Working with you was an absolute pleasure.", date: "2025-06-15" },
  { name: "Karuppiah", message: "Clean code, smooth UX, and always delivered on time. Looking forward to more!", date: "2025-05-22" },
  { name: "Vivek", message: "Professional execution with an eye for detail. Highly recommended.", date: "2025-04-10" },
  { name: "Mohit", message: "The portfolio redesign looks incredible. shadcn/ui wizardry at its finest.", date: "2025-03-28" },
];
