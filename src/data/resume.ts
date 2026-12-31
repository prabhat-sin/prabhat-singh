export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  location: string;
  mode?: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectArchitectureStep {
  label: string;
  detail: string;
  stageTech: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  stack: string[];
  overview: string;
  capabilities: string[];
  highlights: string[];
  architectureFlow: ProjectArchitectureStep[];
}

export interface SkillGroup {
  category: string;
  items: string[];
  application: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  affiliation: string;
  period: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  context: string;
  detail: string;
}

export const PROFILE = {
  name: "Prabhat Vinod Singh",
  shortName: "Prabhat V. Singh",
  monogram: "PS",
  roles: ["AI/ML Engineer", "Web Developer", "Co-Founder"],
  headline:
    "Engineering safety-first platforms, multilingual AI assistants, and responsive web systems.",
  bio: "B.E. Artificial Intelligence & Machine Learning undergraduate at the University of Mumbai, Co-Founder & Data Analyst at SecureHer, and former Full-Stack Web Development Intern at Mindrops Solutions Pvt. Ltd.",
  email: "singhprabhat400097@gmail.com",
  phone: "8591612869",
  location: "Mumbai, Maharashtra",
  linkedinHandle: "prabhat-singh-95b764307",
  linkedinUrl: "https://www.linkedin.com/in/prabhat-singh-95b764307",
  dossier: [
    { label: "Discipline", value: "AI/ML Engineering & Full-Stack Web" },
    { label: "Venture", value: "Co-Founder & Data Analyst, SecureHer" },
    { label: "Education", value: "B.E. AI & ML, Univ. of Mumbai (2023–2027)" },
    { label: "Recognition", value: "1st Prize BIZPITCH ARENA · IIT Techfest Finalist" },
    { label: "Base", value: "Mumbai, Maharashtra, India" },
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "mindrops",
    index: "01",
    role: "Web Development Intern",
    organization: "Mindrops Solutions Pvt. Ltd.",
    location: "Delhi, India",
    mode: "On-site",
    period: "Aug 2025 – Mar 2026",
    summary:
      "Full-stack web development contributor delivering client-facing interfaces and Node.js backend capabilities across desktop and mobile viewports.",
    highlights: [
      "Worked as a full-stack web development intern, contributing to client-facing projects with a focus on responsive UI/UX.",
      "Designed and implemented user interfaces using React.js, Bootstrap, and modern CSS techniques.",
      "Built and maintained backend features using Node.js, enhancing application performance and reliability.",
      "Applied JavaScript and responsive web design principles to deliver cross-device compatible web experiences.",
      "Collaborated in team settings demonstrating strong leadership, management, and problem-solving skills.",
    ],
    tags: ["React.js", "Node.js", "JavaScript", "Bootstrap", "Modern CSS", "Responsive UI/UX"],
  },
  {
    id: "secureher",
    index: "02",
    role: "Co-Founder & Data Analyst",
    organization: "SecureHer (Women Safety Devices)",
    location: "Mumbai, Maharashtra",
    period: "Aug 2024 – Present",
    summary:
      "Product design and data analytics lead for a social-impact technology venture focused on women's personal safety hardware and software optimization.",
    highlights: [
      "Spearheaded product design and analytics for a startup focused on women's safety technology.",
      "Developed data-driven insights for feature optimization and user safety enhancements.",
      "Collaborated with cross-functional teams for product development and outreach initiatives.",
      "Finalist at IIT Techfest, recognized for innovation in social impact technology.",
    ],
    tags: ["Product Design", "Data Analytics", "User Safety", "IIT Techfest Finalist"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "raksh",
    index: "01",
    title: "RAKSH",
    subtitle: "Digital Safety & Privacy Application",
    category: "Full-Stack Safety Platform",
    stack: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "React Router",
      "Supabase",
      "Leaflet",
    ],
    overview:
      "A mobile-first safety and privacy platform consolidating emergency response, encrypted utility tools, and real-time location intelligence into a unified interface.",
    capabilities: [
      "SOS Emergency Flow",
      "Live Location Sharing",
      "App Locking",
      "Secure Authentication",
      "Private Vault Storage",
      "Secure Chat",
      "Private Browsing",
      "Smart Search",
    ],
    highlights: [
      "Developed a mobile-first safety and privacy application integrating emergency assistance, secure data protection, and smart utility features into a unified platform.",
      "Implemented key safety features including SOS emergency flow, live location sharing, app locking, secure authentication, private vault storage, secure chat, private browsing, and smart search.",
      "Built a scalable component-based architecture using React, TypeScript, Tailwind CSS, and shadcn/ui, with React Router for multi-screen navigation and a responsive user experience.",
      "Integrated Supabase for backend services and data management and Leaflet for interactive map-based location functionality, creating a foundation for scalable real-time safety services.",
      "Designed a polished, user-centric interface with a strong focus on privacy, accessibility, security, and responsive mobile-first design.",
    ],
    architectureFlow: [
      {
        label: "01 / Interface Layer",
        detail: "Mobile-first React + TypeScript views via React Router & shadcn/ui",
        stageTech: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Router"],
      },
      {
        label: "02 / Safety & Privacy Modules",
        detail: "SOS triggers, app lock, private vault, secure chat & private browsing",
        stageTech: ["React.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      },
      {
        label: "03 / Realtime Services",
        detail: "Supabase authentication & data management paired with Leaflet live maps",
        stageTech: ["Supabase", "Leaflet"],
      },
    ],
  },
  {
    id: "voiceai",
    index: "02",
    title: "VoiceAI",
    subtitle: "Multilingual Personal Voice Assistant",
    category: "Conversational AI & Speech Pipeline",
    stack: [
      "Python",
      "Google Gemini API",
      "NLP",
      "Speech-to-Text",
      "gTTS",
      "pyttsx3",
      "Google APIs",
    ],
    overview:
      "A modular Python voice assistant uniting speech recognition, Google Gemini reasoning, and dual text-to-speech synthesis across six languages.",
    capabilities: [
      "6 Languages Supported",
      "Hindi, Marathi & German",
      "Speech-to-Text Input",
      "Gemini Reasoning",
      "Task Execution",
      "Real-Time Audio Feedback",
    ],
    highlights: [
      "Developed a multilingual AI voice assistant in Python integrating the Google Gemini API for smart responses in 6 languages including Hindi, Marathi, and German.",
      "Implemented speech-to-text, NLP, and text-to-speech features using Google APIs and open-source libraries (gTTS, pyttsx3).",
      "Designed modular system architecture capable of handling queries, task execution, and real-time conversational feedback.",
    ],
    architectureFlow: [
      {
        label: "01 / Acoustic Capture",
        detail: "Multilingual Speech-to-Text intake across 6 languages (incl. Hindi, Marathi, German)",
        stageTech: ["Python", "Speech-to-Text", "Google APIs"],
      },
      {
        label: "02 / Language Intelligence",
        detail: "NLP processing & Google Gemini API reasoning for queries and task execution",
        stageTech: ["Python", "Google Gemini API", "NLP"],
      },
      {
        label: "03 / Vocal Synthesis",
        detail: "Real-time conversational voice output via gTTS and pyttsx3 engines",
        stageTech: ["Python", "gTTS", "pyttsx3"],
      },
    ],
  },
  {
    id: "legal-ai",
    index: "03",
    title: "Legal AI",
    subtitle: "Indian Law Analyzer",
    category: "Domain-Specific NLP System",
    stack: ["Natural Language Processing", "Legal Context Extraction", "Clause Interpretation"],
    overview:
      "An NLP-powered legal analysis tool designed to parse Indian statutes and clauses, making complex legal context readable for students and practitioners.",
    capabilities: [
      "Indian Law Parsing",
      "Clause Interpretation",
      "Legal Context Extraction",
      "Accessible Summaries",
    ],
    highlights: [
      "Built an AI-based tool to analyze and interpret Indian legal laws and clauses using NLP models.",
      "Enhanced accessibility of legal information for students and professionals by extracting legal context from text.",
    ],
    architectureFlow: [
      {
        label: "01 / Statutory Input",
        detail: "Ingestion of Indian legal laws, statutes, and contractual clauses",
        stageTech: ["Legal Context Extraction"],
      },
      {
        label: "02 / NLP Extraction",
        detail: "Natural language models identify obligations, definitions, and legal context",
        stageTech: ["Natural Language Processing", "Legal Context Extraction"],
      },
      {
        label: "03 / Structured Readout",
        detail: "Clear interpretation formatted for legal students and professionals",
        stageTech: ["Clause Interpretation"],
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "C"],
    application: "Core application logic, AI pipelines, and typed frontend engineering",
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "React.js",
      "Node.js",
      "Bootstrap",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "React Router",
    ],
    application: "Full-stack client projects, modular component architectures, and multi-screen apps",
  },
  {
    category: "AI / ML & NLP",
    items: [
      "Google Gemini API",
      "Natural Language Processing",
      "gTTS",
      "pyttsx3",
      "Speech-to-Text",
    ],
    application: "Multilingual voice reasoning and legal clause analysis systems",
  },
  {
    category: "Web, Backend & Maps",
    items: [
      "Responsive Web Design",
      "User Interface Design",
      "REST APIs",
      "Supabase",
      "Leaflet",
    ],
    application: "Real-time location tracking, backend auth/data sync, and cross-device layouts",
  },
  {
    category: "Leadership & Creative",
    items: [
      "Leadership",
      "Communication",
      "Public Speaking",
      "Critical Thinking",
      "Team Collaboration",
      "Problem Solving",
      "UI Designing",
      "Event Planning",
      "Modeling",
    ],
    application: "Startup co-founding, college governance committees, and cross-functional delivery",
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: "Discipline Head of College",
    organization: "Universal College of Engineering",
    location: "Mumbai, Maharashtra",
    period: "Aug 2025 – Apr 2026",
    highlights: [
      "Led discipline and conduct initiatives across campus, promoting a safe and respectful environment.",
      "Coordinated with faculty and student bodies under Human Rights guidelines.",
    ],
  },
  {
    role: "Joint Anti-Ragging Head",
    organization: "Universal College of Engineering",
    location: "Mumbai, Maharashtra",
    period: "Jul 2024 – Present",
    highlights: [
      "Promoted a safe, inclusive environment through student awareness programs.",
      "Handled conflict resolution and reporting under UGC guidelines.",
    ],
  },
  {
    role: "Hospitality Head",
    organization: "Universal College of Engineering",
    location: "Mumbai, Maharashtra",
    period: "Aug 2023 – Jul 2024",
    highlights: [
      "Led guest management and event hospitality during college fests and programs.",
      "Coordinated with teams to ensure seamless experiences for VIPs and attendees.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    institution: "Universal College of Engineering, Palghar",
    affiliation: "University of Mumbai",
    period: "Jul 2023 – May 2027",
  },
  {
    degree: "Higher Secondary Education (Science)",
    institution: "Thakur College of Science and Commerce",
    affiliation: "Mumbai, Maharashtra",
    period: "Jun 2021 – Feb 2023",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "A1",
    title: "1st Prize — BIZPITCH ARENA",
    context: "National Level Intercollegiate Festival, K.E.S. Shroff College",
    detail: "Awarded top honors for the SecureHer women safety innovation pitch.",
  },
  {
    index: "A2",
    title: "Finalist — IIT Techfest",
    context: "Social Impact Technology",
    detail: "Recognized for product innovation and safety engineering with SecureHer.",
  },
  {
    index: "A3",
    title: "Internship Certificate",
    context: "Mindrops Solutions Pvt. Ltd. (Aug 2025 – Mar 2026)",
    detail: "Certified full-stack web development contributor on client-facing products.",
  },
  {
    index: "A4",
    title: "500+ LinkedIn Connections",
    context: "Tech & AI/ML Community",
    detail: "Active professional network across engineering, product, and applied AI.",
  },
];
