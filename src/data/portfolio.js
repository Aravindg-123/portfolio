export const personalInfo = {
  name: "Aravind G",
  headline: "Computer Science Student | Aspiring Full-Stack Engineer",
  email: "aravindg826@gmail.com",
  github: "https://github.com/Aravindg-123",
  linkedin: "https://www.linkedin.com/in/aravind-g-4a6773293/",
  institution: "Vellore Institute of Technology Chennai",
  degree: "B.Tech, Expected Jul 2026",
};

export const aboutText = `I am a passionate CS student at Vellore Institute of Technology Chennai (B.Tech, Expected Jul 2026). I have a strong foundation in data structures, algorithms, and full-stack development. I am highly experienced in designing AI-integrated software and end-to-end architectures, ranging from React/Node.js web applications to computer-vision and hardware-cloud integrations.`;

export const projects = [
  {
    id: 1,
    title: "AI Virtual Keyboard",
    shortDesc: "Camera-based virtual keyboard with homography correction and per-finger press detection.",
    tags: ["Python", "YOLOv8", "OpenCV", "MediaPipe"],
    detail: `Built using Python, YOLOv8, OpenCV, and MediaPipe. A camera-based virtual keyboard featuring homography-based perspective correction and per-finger press detection for a mobile-accessibility use case. The system detects hand landmarks in real time and maps finger-tip positions onto a projected keyboard layout, enabling touchless typing.`,
    category: "Computer Vision / AI",
    year: "2024",
  },
  {
    id: 2,
    title: "RAG Data Analysis Agent",
    shortDesc: "Polyglot RAG pipeline with document-similarity grouping to query CSV/PDF files.",
    tags: ["Java", "Spring AI", "Python", "FastAPI", "Chroma", "Claude API"],
    detail: `A polyglot system using Java (Spring AI), Python (FastAPI), Chroma, and Claude API. A local-first RAG pipeline with document-similarity grouping to query CSV/PDF files. Documents are chunked, embedded, and stored in a Chroma vector store; queries are routed through a Spring AI orchestrator that calls a FastAPI microservice for retrieval before sending context to Claude.`,
    category: "AI / Backend",
    year: "2025",
  },
  {
    id: 3,
    title: "CareCircle",
    shortDesc: "Elderly-care coordination platform with a 16-table Oracle SQL schema.",
    tags: ["React", "Node.js", "Oracle SQL"],
    detail: `An elderly-care coordination platform using React, Node.js, and Oracle SQL. Engineered a 16-table database schema with complex querying and sequence management. The platform connects caregivers, family members, and medical staff through real-time task assignment, medication tracking, and incident reporting.`,
    category: "Full-Stack",
    year: "2024",
  },
  {
    id: 4,
    title: "KSP Intelligence Command Center",
    shortDesc: "Bilingual AI portal for law enforcement hosting a Qwen Coder 7B Instruct LLM.",
    tags: ["React", "TypeScript", "Flask", "Zoho Catalyst", "Qwen 7B"],
    detail: `A bilingual AI intelligence portal for law enforcement using React, TypeScript, Flask, and Zoho Catalyst with a hosted Qwen Coder 7B Instruct LLM. The portal supports Kannada and English, provides case-file summarisation, suspect matching, and an AI assistant trained on procedural law enforcement documentation.`,
    category: "AI / Full-Stack",
    year: "2025",
  },
  {
    id: 5,
    title: "Mosaic",
    shortDesc: "AI-powered local-first weekend planner built for the PowerSync hackathon.",
    tags: ["AI", "PowerSync", "Local-First"],
    detail: `An AI-powered local-first weekend planner app developed for the PowerSync hackathon. Mosaic uses offline-capable sync primitives to plan activities, suggest locations, and schedule events — all while working without an internet connection. AI recommendations are generated via an embedded model that runs entirely on-device.`,
    category: "Hackathon / AI",
    year: "2025",
  },
  {
    id: 6,
    title: "Smart Waste Management",
    shortDesc: "ESP32 sensor network with cloud logging and predictive fill-rate modeling.",
    tags: ["ESP32", "Google Apps Script", "IoT", "ML"],
    detail: `A hardware-based system integrating ESP32 sensors with cloud data logging via Google Apps Script, featuring predictive modeling for bin fill rates. Ultrasonic sensors report fill levels to a cloud dashboard; a lightweight regression model predicts overflow risk and triggers alerts to municipal workers before bins reach capacity.`,
    category: "IoT / Hardware",
    year: "2024",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["C", "C++", "Java", "Python", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    category: "Backend & API",
    items: ["FastAPI", "Uvicorn", "Node.js", "Spring AI", "Flask"],
  },
  {
    category: "Frontend & UI",
    items: ["React", "TypeScript", "Tailwind CSS", "Lucide React", "Framer Motion"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "Oracle SQL", "Chroma", "Web Storage APIs"],
  },
  {
    category: "ML & Data Science",
    items: ["TensorFlow", "PyTorch", "Pandas", "CodeBERT", "YOLOv8", "OpenCV", "MediaPipe", "RAG Pipelines"],
  },
];

export const experience = {
  research: {
    title: "Research",
    description:
      "Anti-Impersonation of Artifacts Spoofing using GLVP feature extraction and DELM classifiers for biometric iris recognition.",
  },
  certifications: [
    "Machine Learning with Python — IBM",
    "Python for Data Science — Top 5% (IIT Madras, NPTEL)",
    "C++ Interview Questions and Answers — CodeChef",
  ],
};
