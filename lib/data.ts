/* -------------------------------------------------------------------------- */
/*  Content schema + default (seed) content                                   */
/*                                                                            */
/*  Everything here is JSON-serializable so it can be edited from the admin   */
/*  UI and persisted to /content/site-content.json. Icons are stored as       */
/*  string names resolved via lib/icons.tsx (iconMap).                        */
/* -------------------------------------------------------------------------- */

export type ServiceColor = "primary" | "secondary" | "accent";

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  available: boolean;
  url: string;
  heroImage: string;
  aboutImage: string;
  formspreeEndpoint: string;
  cvUrl: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Social {
  label: string;
  href: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Service {
  title: string;
  icon: string;
  description: string;
  features: string[];
  color: ServiceColor;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  status?: string; // e.g. "Completed" | "In Progress"
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  demo: string;
  repo: string;
  links?: NavLink[];
  published?: boolean;
}

export interface ExperienceItem {
  role: string;
  period: string;
  summary: string;
  points: string[];
}

export interface Testimonial {
  name: string;
  company: string;
  avatar: string;
  rating: number;
  review: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  href?: string;
}

export const defaultSectionCopy = {
  aboutTitle: "A bit about me",
  servicesTitle: "What I can do for you",
  servicesIntro: "Software and technical support for businesses and institutions.",
  skillsTitle: "My technical toolkit",
  portfolioTitle: "Selected work",
  experienceTitle: "Experience & education",
  testimonialsTitle: "What clients say",
  blogTitle: "Latest writing",
  contactTitle: "What are you working on?",
  contactIntro: "Tell me what you have in mind and where you could use a hand.",
  contactAction: "Get in touch",
};

export interface SiteContent {
  siteConfig: SiteConfig;
  sectionCopy: typeof defaultSectionCopy;
  navLinks: NavLink[];
  socials: Social[];
  heroTitles: string[];
  stats: Stat[];
  bio: string[];
  services: Service[];
  skillGroups: SkillGroup[];
  portfolioCategories: string[];
  projects: Project[];
  experience: ExperienceItem[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
}

/* -------------------------------------------------------------------------- */
/*  Default content                                                            */
/* -------------------------------------------------------------------------- */

export const defaultContent: SiteContent = {
  sectionCopy: defaultSectionCopy,
  siteConfig: {
    name: "Jackson Lufungulo",
    shortName: "Jackson",
    role: "Software Engineer & Technology Solutions Provider",
    description:
      "From Zambia's Copperbelt, I build software that helps businesses and institutions automate everyday work, connect their systems, and make better use of their data.",
    email: "jasonlufungulo3@gmail.com",
    phone: "+26 0777 281 532",
    location: "Copperbelt, Zambia · Available worldwide",
    available: true,
    url: "https://jacksonlufungulo.dev",
    heroImage: "/uploads/yuppy-1781982266973.png",
    aboutImage: "/uploads/prof-jackson-1781982324061.jpg",
    formspreeEndpoint: "https://formspree.io/f/mnjkagqa",
    cvUrl: "",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Skills", href: "#skills" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/jacksonlufungulo",
      icon: "Github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jackson-lufungulo-157982269",
      icon: "Linkedin",
    },
    {
      label: "Facebook",
      href: "https://web.facebook.com/profile.php?id=61579035239921&__tn__=-UC*F",
      icon: "Facebook",
    },
  ],

  heroTitles: [],

  stats: [],

  bio: [
    "I'm Jackson, a software engineer and technology entrepreneur with a background in Information Systems and Digital Business. I start by finding out where people lose time or where information gets stuck.",
    "That approach has shaped the tools I build, from a university help desk and digital logbooks to payment integrations for Zambian businesses. At Draxford Technologies, I lead engineering and also support the teachers using Nzelu AI.",
  ],

  services: [
    {
      title: "Custom Software & Websites",
      icon: "Code2",
      description: "I build web applications and internal tools around the way your team works.",
      features: ["Web applications", "Responsive websites", "Enterprise systems"],
      color: "primary",
    },
    {
      title: "AI & Workflow Automation",
      icon: "Zap",
      description: "I automate repetitive steps so people spend less time on paperwork and follow-ups.",
      features: ["AI-assisted tools", "Workflow automation", "Document processing"],
      color: "secondary",
    },
    {
      title: "Data & Business Intelligence",
      icon: "Database",
      description: "I build dashboards and reports that make it easier to see what needs attention.",
      features: ["Dashboards", "Analytics", "Reporting"],
      color: "accent",
    },
    {
      title: "API Integration & IT Consulting",
      icon: "Layers",
      description: "I connect the tools you already use and help you decide what to build next.",
      features: ["Payment integration", "Third-party APIs", "Technical guidance"],
      color: "primary",
    },
  ],

  skillGroups: [
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 94 },
        { name: "Next.js", level: 91 },
        { name: "TypeScript", level: 90 },
        { name: "HTML", level: 98 },
        { name: "CSS", level: 95 },
      ],
    },
    {
      category: "Backend, Data & Databases",
      skills: [
        { name: "Node.js", level: 87 },
        { name: "PHP", level: 78 },
        { name: "Python", level: 82 },
        { name: "MySQL", level: 80 },
      ],
    },
    {
      category: "Development Tools",
      skills: [
        { name: "Git", level: 92 },
        { name: "GitHub", level: 93 },
        { name: "Docker", level: 75 },
        { name: "VS Code", level: 96 },
      ],
    },
  ],

  portfolioCategories: [
    "All",
    "Graphic Design",
    "Web Development",
    "UI/UX",
    "Branding",
    "Freelance Projects",
  ],

  projects: [
    {
      id: "student-helpdesk",
      title: "Student Helpdesk",
      category: "Web Development",
      status: "Live",
      description:
        "One place for Mukuba University students in Kitwe to ask for help, track requests, and find answers.",
      longDescription:
        "Mukuba Help Desk is a self-service support portal for students at Mukuba University in Kitwe, Zambia. Students raise and track support tickets, browse a knowledge base, and complete key academic workflows — graduation clearance, de-registration, and appeals — from a single dashboard, with real-time notifications and live chat support.",
      image: "/uploads/helpdesk.png",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      demo: "",
      repo: "",
    },
    {
      id: "logbook-pro",
      title: "LogBook Pro",
      category: "Web Development",
      status: "Live",
      description:
        "Students record their industrial attachments online, and supervisors can review entries as they go.",
      longDescription:
        "LogBook Pro is a Digital Attachment Logbook System that replaces the paper logbook for students on industrial attachment. Students record daily entries, submit weekly summaries, and track attachment progress, while supervisors review, approve, or reject entries with feedback — all backed by analytics dashboards and an in-app messaging system.",
      image: "/uploads/logbook-student-dashboard.png",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      demo: "",
      repo: "",
    },
    {
      id: "zampa",
      title: "ZamPa",
      category: "Web Development",
      status: "Live",
      description: "One payment gateway for Zambian businesses to accept mobile money and cards.",
      longDescription:
        "ZamPa is a payment gateway that lets Zambian merchants accept payments through a single API — MTN MoMo, Airtel Money, Zamtel Kwacha, Visa/Mastercard and ZamPay. The merchant dashboard surfaces transaction volumes, settlements, API keys and webhooks, giving businesses one place to manage and reconcile every payment.",
      image: "/uploads/zampa.png",
      tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      demo: "",
      repo: "",
    },
  ],

  experience: [
    {
      role: "Head of Engineering & Acting Customer Support",
      period: "Draxford Technologies",
      summary: "Lead engineering and handle customer support for Nzelu AI, which helps teachers with planning and documentation.",
      points: [],
    },
    {
      role: "Independent Software Engineer",
      period: "Freelance & personal ventures",
      summary: "Build software for clients and my own ventures, including student support, digital logbooks, and payment tools.",
      points: [],
    },
    {
      role: "IT Intern",
      period: "September–October 2025",
      summary: "Kalulushi Municipal Council.",
      points: [],
    },
    {
      role: "BSc Information Systems and Digital Business",
      period: "Education",
      summary: "Mukuba University · Merit",
      points: [],
    },
  ],

  testimonials: [],

  blogPosts: [],
};
