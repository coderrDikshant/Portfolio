import type { ComponentType, SVGProps } from "react";
import {
  Mail,
  Phone,
  Code2,
  Cpu,
  Cloud,
  Smartphone,
  Brain,
  Boxes,
  Terminal,
  Sparkles,
  Trophy,
  Users,
  Rocket,
  Layers,
} from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/icons/BrandIcons";

/** Shared icon type — fits both lucide icons and our custom brand SVGs. */
export type IconType = ComponentType<
  SVGProps<SVGSVGElement> & { size?: number | string }
>;

/* -------------------------------------------------------------------------- */
/*  PROFILE                                                                     */
/*  NOTE: Social URLs below are best-guess placeholders — update them with      */
/*  your real handles. Everything else is derived from your resume.             */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Dikshant Jha",
  firstName: "Dikshant",
  lastName: "Jha",
  initials: "DJ",
  title: "Software Engineer",
  // Strings cycled through the hero typing effect
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Mobile App Engineer",
    "ML & Computer Vision Builder",
    "Cloud & Backend Developer",
  ],
  tagline:
    "I build performant, end-to-end products — from cloud-native backends and real-time mobile apps to computer-vision and ML systems that ship measurable impact.",
  location: "Jodhpur, India",
  availability: "Open to SDE internships & new-grad roles",
  email: "mvdikshant@gmail.com",
  academicEmail: "b23es1014@iitj.ac.in",
  phone: "+91 7289086751",
  resumeUrl: "/resume.pdf",
} as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
  handle: string;
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/coderrDikshant",
    icon: GithubIcon,
    handle: "@dikshant-jha",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dikshant-jha/",
    icon: LinkedinIcon,
    handle: "in/dikshant-jha",
  },
  {
    label: "X / Twitter",
    href: "https://x.com/dikshant_jha",
    icon: XIcon,
    handle: "@dikshant_jha",
  },
  {
    label: "Email",
    href: "mailto:mvdikshant@gmail.com",
    icon: Mail,
    handle: "mvdikshant@gmail.com",
  },
];

export const contactChannels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    label: "Academic Email",
    value: profile.academicEmail,
    href: `mailto:${profile.academicEmail}`,
    icon: Mail,
  },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "GitHub", value: "github.com/coderrDikshant", href: socials[0].href, icon: GithubIcon },
];

/* -------------------------------------------------------------------------- */
/*  ABOUT                                                                       */
/* -------------------------------------------------------------------------- */

export const about = {
  headline: "Engineering products end-to-end — from idea to production.",
  paragraphs: [
    "I'm a Computer Science undergraduate at IIT Jodhpur who likes to live across the whole stack. Whether it's wiring up AWS Cognito auth for a published job-portal app, building a Flutter + Firebase platform used by hundreds of students, or implementing a Graph-Cut image-segmentation pipeline from scratch, I gravitate toward problems where solid engineering produces a number you can point to.",
    "My work spans mobile, cloud, machine learning, and robotics. I've shipped to the Play Store, coordinated multi-robot SLAM systems at Inter-IIT, and deployed ML models behind responsive web apps with sub-second latency. I care about clean architecture, real-time reliability, and interfaces that feel effortless.",
    "Right now I'm focused on full-stack and backend engineering — designing systems that scale, stay fast under concurrent load, and turn into products people actually use.",
  ],
  highlights: [
    "Published a production mobile app to the Play Store",
    "700+ installs and 318 monthly active users on a self-built platform",
    "Top 10 of 23 IITs at Inter-IIT Tech Meet 13.0",
    "80.14% accuracy ML system deployed behind a Flask API",
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Database Management Systems",
    "Machine Learning",
    "Computer Architecture",
    "Design & Analysis of Algorithms",
  ],
};

/* -------------------------------------------------------------------------- */
/*  SKILLS  (organized truthfully from resume)                                  */
/* -------------------------------------------------------------------------- */

export type SkillCategory = {
  title: string;
  icon: IconType;
  accent: string; // tailwind/hex used for glow
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Terminal,
    accent: "#7c5cff",
    skills: ["C / C++", "Python", "JavaScript", "Kotlin", "Dart", "Arduino"],
  },
  {
    title: "Frontend & Mobile",
    icon: Smartphone,
    accent: "#22d3ee",
    skills: ["React.js", "Flutter", "HTML", "CSS", "Responsive UI"],
  },
  {
    title: "Backend & APIs",
    icon: Code2,
    accent: "#34d399",
    skills: ["Flask", "REST APIs", "AWS Lambda", "Postman", "OOP Design"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    accent: "#f472b6",
    skills: ["AWS Cognito", "DynamoDB", "AWS IAM", "Firebase", "Git & GitHub"],
  },
  {
    title: "ML & Computer Vision",
    icon: Brain,
    accent: "#fbbf24",
    skills: ["OpenCV", "XGBoost", "Neural Networks", "PCA", "SVM / Random Forest"],
  },
  {
    title: "Robotics & Systems",
    icon: Cpu,
    accent: "#60a5fa",
    skills: ["ROS", "SLAM", "Multi-Robot Coordination", "LSRB Pathfinding"],
  },
];

/* -------------------------------------------------------------------------- */
/*  EXPERIENCE                                                                  */
/* -------------------------------------------------------------------------- */

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  stack: string[];
  summary: string;
  achievements: string[];
  link?: { label: string; href: string };
  accent: string;
};

export const experiences: ExperienceItem[] = [
  {
    company: "VibrantMinds Technologies Pvt. Ltd.",
    role: "Mobile / Cloud Developer",
    period: "May 2025 — Jul 2025",
    stack: ["Flutter", "AWS Cognito", "AWS Lambda", "DynamoDB", "Firebase"],
    summary:
      "Took a job-portal app from zero to the Play Store in under two months, owning the full cloud-backed mobile stack.",
    achievements: [
      "Shipped a production job-portal app to the Play Store in under 2 months.",
      "Implemented secure AWS Cognito authentication for managed, scalable user sign-in.",
      "Automated job-visibility logic with AWS Lambda and powered real-time listings on DynamoDB.",
    ],
    link: { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.vibrantmind.myapp&hl=en_IN" },
    accent: "#7c5cff",
  },
  {
    company: "Rigbetel Labs · Inter-IIT Tech Meet 13.0",
    role: "Robotics Software Engineer",
    period: "Sep 2024 — Dec 2024",
    stack: ["ROS", "SLAM", "Python", "Multi-Robot"],
    summary:
      "Represented IIT Jodhpur at Inter-IIT Tech Meet 13.0, building a coordinated multi-robot mapping system.",
    achievements: [
      "Secured 10th place out of 23 IITs in a national-level robotics challenge.",
      "Developed a ROS-based multi-robot SLAM system with coordinated Tortoise bots.",
      "Engineered real-time coordination between robots for shared map building.",
    ],
    accent: "#22d3ee",
  },
  {
    company: "Robotics Society, IIT Jodhpur",
    role: "Project Mentor",
    period: "Sep 2024 — Nov 2024",
    stack: ["Embedded C", "Arduino", "Algorithms", "Teaching"],
    summary:
      "Designed and taught a hands-on robotics curriculum, lifting project completion rates across a large cohort.",
    achievements: [
      "Mentored 30+ students through an end-to-end robotics build.",
      "Raised project completion rate to 90% with a structured curriculum.",
      "Authored an LSRB-algorithm-based Line-Follower Robot course from scratch.",
    ],
    accent: "#34d399",
  },
];

/* -------------------------------------------------------------------------- */
/*  PROJECTS                                                                    */
/* -------------------------------------------------------------------------- */

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: "Mobile" | "Computer Vision" | "Machine Learning" | "Cloud";
  description: string;
  stack: string[];
  highlights: string[];
  impact: string;
  links: { github?: string; demo?: string };
  accent: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "collegesync",
    title: "CollegeSync",
    subtitle: "Cross-platform campus super-app",
    period: "Nov 2024 — Jan 2025",
    category: "Mobile",
    description:
      "A cross-platform mobile app that centralizes academic resources, clubs, events, and senior contacts for first-year students — built with Flutter and a Kotlin + Firebase Android edition.",
    stack: ["Flutter", "Dart", "Kotlin", "Firebase Auth", "Firestore"],
    highlights: [
      "Designed real-time backend services that stayed reliable under hundreds of concurrent onboarding users.",
      "Secured access with Firebase Authentication while keeping the app scalable.",
      "Drove sustained engagement of 16+ minutes per user, per day.",
    ],
    impact: "700+ installs · 318 monthly active users · 16+ min daily engagement",
    links: { github: "https://github.com/coderrDikshant/College_app_dvtt" },
    accent: "#22d3ee",
    featured: true,
  },
  {
    id: "graphcut",
    title: "GraphCut Image Segmentation",
    subtitle: "Max-flow / min-cut segmentation from scratch",
    period: "Jan 2025 — Mar 2025",
    category: "Computer Vision",
    description:
      "An image-segmentation pipeline implemented from first principles in C++ and OpenCV, modelling each image as a weighted graph and solving foreground/background separation as an energy-minimization problem.",
    stack: ["C++", "OpenCV", "Graph Theory", "Edmonds–Karp"],
    highlights: [
      "Modelled images as weighted graphs with ~10⁴ pixel nodes encoding color similarity and spatial coherence.",
      "Estimated foreground/background likelihoods with Gaussian probability models.",
      "Solved energy minimization via the Edmonds–Karp max-flow/min-cut algorithm.",
    ],
    impact: "+30% segmentation accuracy vs. baseline · −25% boundary artifacts",
    links: { github: "https://github.com/coderrDikshant/GraphCut-" },
    accent: "#7c5cff",
    featured: true,
  },
  {
    id: "ml-prediction",
    title: "Student Performance Predictor",
    subtitle: "End-to-end ML system + Flask deployment",
    period: "Sep 2024 — Nov 2024",
    category: "Machine Learning",
    description:
      "An end-to-end machine-learning system that predicts student performance to enable early academic intervention, comparing multiple model families and shipping the winner behind a responsive web app.",
    stack: ["Python", "XGBoost", "scikit-learn", "Flask", "PCA"],
    highlights: [
      "Trained and evaluated 3+ model families — Decision Trees, XGBoost, and Neural Networks.",
      "Boosted accuracy with feature engineering, PCA, and classifiers like SVM, Random Forest, LDA & MLP.",
      "Deployed serialized PKL models through Flask with sub-second prediction latency.",
    ],
    impact: "80.14% prediction accuracy · sub-second inference",
    links: { github: "https://github.com/coderrDikshant/customer_churn" },
    accent: "#fbbf24",
    featured: true,
  },
  {
    id: "job-portal",
    title: "Job Portal App",
    subtitle: "Cloud-native hiring platform",
    period: "May 2025 — Jul 2025",
    category: "Cloud",
    description:
      "A published job-portal mobile app with a fully serverless AWS backend — secure auth, automated job-visibility rules, and real-time listings, delivered end-to-end in under two months.",
    stack: ["Flutter", "AWS Cognito", "AWS Lambda", "DynamoDB"],
    highlights: [
      "Built secure sign-in with AWS Cognito and fine-grained IAM.",
      "Automated job-visibility workflows with AWS Lambda functions.",
      "Served real-time job listings from DynamoDB at low latency.",
    ],
    impact: "Live on the Play Store · shipped in < 2 months",
    links: { demo: "https://play.google.com/store/apps/details?id=com.vibrantmind.myapp&hl=en_IN" },
    accent: "#34d399",
  },
];

/* -------------------------------------------------------------------------- */
/*  STATS                                                                       */
/* -------------------------------------------------------------------------- */

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: IconType;
  decimals?: number;
};

export const stats: Stat[] = [
  { label: "Years of Engineering", value: 2, suffix: "+", icon: Rocket },
  { label: "Projects & Products", value: 6, suffix: "+", icon: Boxes },
  { label: "App Installs", value: 700, suffix: "+", icon: Smartphone },
  { label: "Technologies Used", value: 20, suffix: "+", icon: Layers },
];

/* -------------------------------------------------------------------------- */
/*  TECH STACK SHOWCASE                                                         */
/* -------------------------------------------------------------------------- */

export type Tech = {
  name: string;
  category: "Languages" | "Frontend" | "Backend" | "Cloud" | "ML" | "Tools";
};

export const techStack: Tech[] = [
  { name: "C++", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Kotlin", category: "Languages" },
  { name: "Dart", category: "Languages" },
  { name: "React.js", category: "Frontend" },
  { name: "Flutter", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Flask", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "ROS", category: "Backend" },
  { name: "AWS Cognito", category: "Cloud" },
  { name: "AWS Lambda", category: "Cloud" },
  { name: "DynamoDB", category: "Cloud" },
  { name: "Firebase", category: "Cloud" },
  { name: "OpenCV", category: "ML" },
  { name: "XGBoost", category: "ML" },
  { name: "scikit-learn", category: "ML" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Postman", category: "Tools" },
];

export const techCategories = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Cloud",
  "ML",
  "Tools",
] as const;

/* -------------------------------------------------------------------------- */
/*  ACHIEVEMENTS & LEADERSHIP                                                    */
/* -------------------------------------------------------------------------- */

export type Achievement = {
  title: string;
  org: string;
  detail: string;
  icon: IconType;
  accent: string;
  kind: "Award" | "Leadership";
};

export const achievements: Achievement[] = [
  {
    title: "Top 10 of 23 IITs",
    org: "Inter-IIT Tech Meet 13.0",
    detail: "Built a ROS-based multi-robot SLAM system with coordinated Tortoise bots.",
    icon: Trophy,
    accent: "#fbbf24",
    kind: "Award",
  },
  {
    title: "Published on Play Store",
    org: "VibrantMinds",
    detail: "Shipped a cloud-native job-portal app to production in under two months.",
    icon: Rocket,
    accent: "#34d399",
    kind: "Award",
  },
  {
    title: "Core Member",
    org: "Robotics Society, IIT Jodhpur",
    detail: "Core contributor driving robotics projects and mentorship across the society.",
    icon: Cpu,
    accent: "#22d3ee",
    kind: "Leadership",
  },
  {
    title: "Assistant Head, App Development",
    org: "Ignus — IIT Jodhpur",
    detail: "Led app-development efforts for IIT Jodhpur's flagship cultural fest.",
    icon: Smartphone,
    accent: "#7c5cff",
    kind: "Leadership",
  },
  {
    title: "Joint Secretary",
    org: "RAW — Media Club, IIT Jodhpur",
    detail: "Helped run the campus media club's creative and operational initiatives.",
    icon: Sparkles,
    accent: "#f472b6",
    kind: "Leadership",
  },
  {
    title: "Mentored 30+ Students",
    org: "Robotics Society",
    detail: "Raised project completion to 90% with a curriculum built from scratch.",
    icon: Users,
    accent: "#60a5fa",
    kind: "Leadership",
  },
];

/* -------------------------------------------------------------------------- */
/*  EDUCATION                                                                   */
/* -------------------------------------------------------------------------- */

export const education = {
  institution: "Indian Institute of Technology, Jodhpur",
  degree: "B.Tech — Computer Science (Major)",
  period: "Aug 2023 — Present",
};

/* -------------------------------------------------------------------------- */
/*  NAV                                                                         */
/* -------------------------------------------------------------------------- */

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];
