export const personalInfo = {
  name: "Aravind G",
  firstName: "Aravind",
  lastName: "G",
  monogram: "AG",
  headline: "CS Student at VIT Chennai · Full-Stack & AI Engineer",
  roles: [
    "Full-Stack Engineer",
    "AI Application Builder",
    "Computer Vision Developer",
    "Problem Solver",
  ],
  email: "aravindg826@gmail.com",
  github: "https://github.com/Aravindg-123",
  linkedin: "https://www.linkedin.com/in/aravind-g-a194b3326/",
  leetcode: "https://leetcode.com/u/Aravind_321/",
  location: "Chennai, Tamil Nadu, India",
  institution: "Vellore Institute of Technology Chennai",
  degree: "B.Tech in Computer Science, Expected Jul 2026",
};

export const aboutText = `I'm a Computer Science student at VIT Chennai who loves shipping products at the intersection of AI and engineering. From camera-based virtual keyboards to polyglot RAG pipelines and full-stack platforms, I design systems end-to-end — React/Node web apps, computer-vision and hardware-cloud integrations, and on-device AI that just works.`;

export const highlights = [
  {
    title: "Full-Stack Engineering",
    desc: "React, Node.js, TypeScript and SQL — from schema design to a polished UI.",
  },
  {
    title: "AI Integration",
    desc: "RAG pipelines, LLM orchestration and computer vision, embedded into real products.",
  },
  {
    title: "End-to-End Ownership",
    desc: "Ideation to deployment — hardware, cloud and interface working as one system.",
  },
];

export const stats = [
  { value: 6, suffix: "+", label: "Projects", desc: "Built" },
  { value: 3, suffix: "+", label: "Certifications", desc: "IBM · NPTEL · CodeChef" },
  { value: 2, suffix: "+", label: "Tech Domains", desc: "AI · Web · IoT" },
];

export const projects = [
  {
    id: 1,
    title: "AI Virtual Keyboard",
    shortDesc: "Camera-based virtual keyboard with homography correction and per-finger press detection.",
    tags: ["Python", "YOLOv8", "OpenCV", "MediaPipe"],
    detail: `Built using Python, YOLOv8, OpenCV, and MediaPipe. A camera-based virtual keyboard featuring homography-based perspective correction and per-finger press detection for a mobile-accessibility use case. The system detects hand landmarks in real time and maps finger-tip positions onto a projected keyboard layout, enabling touchless typing.`,
    category: "Computer Vision",
    year: "2024",
    emoji: "⌨️",
  },
  {
    id: 2,
    title: "RAG Data Analysis Agent",
    shortDesc: "Polyglot RAG pipeline with document-similarity grouping to query CSV/PDF files.",
    tags: ["Java", "Spring AI", "Python", "FastAPI", "Chroma", "Claude API"],
    detail: `A polyglot system using Java (Spring AI), Python (FastAPI), Chroma, and Claude API. A local-first RAG pipeline with document-similarity grouping to query CSV/PDF files. Documents are chunked, embedded, and stored in a Chroma vector store; queries are routed through a Spring AI orchestrator that calls a FastAPI microservice for retrieval before sending context to Claude.`,
    category: "AI / Backend",
    year: "2025",
    emoji: "🧠",
  },
  {
    id: 3,
    title: "CareCircle",
    shortDesc: "Elderly-care coordination platform with a 16-table Oracle SQL schema.",
    tags: ["React", "Node.js", "Oracle SQL"],
    detail: `An elderly-care coordination platform using React, Node.js, and Oracle SQL. Engineered a 16-table database schema with complex querying and sequence management. The platform connects caregivers, family members, and medical staff through real-time task assignment, medication tracking, and incident reporting.`,
    category: "Full-Stack",
    year: "2024",
    emoji: "💙",
  },
  {
    id: 4,
    title: "KSP Intelligence Command Center",
    shortDesc: "Bilingual AI portal for law enforcement hosting a Qwen Coder 7B Instruct LLM.",
    tags: ["React", "TypeScript", "Flask", "Zoho Catalyst", "Qwen 7B"],
    detail: `A bilingual AI intelligence portal for law enforcement using React, TypeScript, Flask, and Zoho Catalyst with a hosted Qwen Coder 7B Instruct LLM. The portal supports Kannada and English, provides case-file summarisation, suspect matching, and an AI assistant trained on procedural law enforcement documentation.`,
    category: "AI / Full-Stack",
    year: "2025",
    emoji: "🛰️",
  },
  {
    id: 5,
    title: "Mosaic",
    shortDesc: "AI-powered local-first weekend planner built for the PowerSync hackathon.",
    tags: ["AI", "PowerSync", "Local-First"],
    detail: `An AI-powered local-first weekend planner app developed for the PowerSync hackathon. Mosaic uses offline-capable sync primitives to plan activities, suggest locations, and schedule events — all while working without an internet connection. AI recommendations are generated via an embedded model that runs entirely on-device.`,
    category: "Hackathon / AI",
    year: "2025",
    emoji: "🎨",
  },
  {
    id: 6,
    title: "Smart Waste Management",
    shortDesc: "ESP32 sensor network with cloud logging and predictive fill-rate modeling.",
    tags: ["ESP32", "Google Apps Script", "IoT", "ML"],
    detail: `A hardware-based system integrating ESP32 sensors with cloud data logging via Google Apps Script, featuring predictive modeling for bin fill rates. Ultrasonic sensors report fill levels to a cloud dashboard; a lightweight regression model predicts overflow risk and triggers alerts to municipal workers before bins reach capacity.`,
    category: "IoT / Hardware",
    year: "2024",
    emoji: "♻️",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend & API",
    items: ["Node.js", "FastAPI", "Flask", "Spring AI", "REST"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "Oracle SQL", "Chroma"],
  },
  {
    category: "AI & ML",
    items: ["PyTorch", "Pandas", "YOLOv8", "OpenCV", "MediaPipe", "RAG Pipelines"],
  },
  {
    category: "Hardware & Cloud",
    items: ["ESP32", "Zoho Catalyst", "Google Apps Script"],
  },
];

export const experience = {
  research: {
    title: "Anti-Impersonation of Artifacts Spoofing",
    description:
      "Biometric iris recognition research using GLVP feature extraction and DELM classifiers to detect artifact-spoofing attacks.",
    tag: "Research Publication",
    year: "2024",
  },
  certifications: [
    "Machine Learning with Python — IBM",
    "Python for Data Science — Top 5% (IIT Madras, NPTEL)",
    "C++ Interview Questions and Answers — CodeChef",
  ],
};
