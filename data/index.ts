export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

// Grouped so a recruiter can scan it in a few seconds.
export const techStackGroups = [
  { label: "Languages", items: ["Java", "JavaScript", "Python", "C#"] },
  {
    label: "Frontend",
    items: ["React", "Redux", "Material-UI"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "Spring Boot", "FastAPI", "REST APIs", "Microservices"],
  },
  { label: "Databases", items: ["MySQL", "MongoDB"] },
  {
    label: "AI / ML",
    items: ["RAG", "FAISS", "LLM APIs", "Machine Learning", "Data Analytics"],
  },
  {
    label: "Cloud & tools",
    items: ["AWS", "CI/CD (GitHub Actions)", "JUnit", "Jest", "Postman", "Git & GitHub"],
  },
  { label: "CS fundamentals", items: ["OOP", "DBMS", "Operating Systems", "SDLC"] },
];

// Flat list kept for anything that still reads it.
export const myTechStack = techStackGroups.flatMap((group) => group.items);

export const projects = [
  {
    id: 1,
    title: "VeriFact AI: AI-Powered Fake News Verifier",
    description:
      "A full-stack fact-checker (FastAPI + React) that combines an ML classifier (TF-IDF + Logistic Regression), RAG semantic search over news articles with FAISS and sentence-transformers, and Groq LLaMA analysis to give a verdict with an explanation. Built on the 72k-article WELFake dataset; it also checks images with OCR and forensics.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-2 lg:min-h-[60vh]",
    titleClassName: "justify-end",
    img: "https://i.pinimg.com/originals/84/f6/d1/84f6d14f1f88d34d3956150d19060d3a.gif",
    github: "https://github.com/Laxmirlola/verifact-ai",
    // TODO(Laxmirlola): add the live demo URL here as `link` once it is deployed.
    techs: ["Python", "FastAPI", "React", "RAG", "FAISS", "Groq LLaMA", "scikit-learn"],
  },
  {
    id: 2,
    title: "AI-Powered Email Reply Generator",
    description:
      "Paste an email, pick a tone (professional, casual, friendly or urgent) and get a ready-to-send reply. A React + Material-UI frontend calls a Spring Boot REST API that prompts Google Gemini.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    titleClassName: "justify-start",
    img: "https://i.pinimg.com/originals/54/b5/24/54b52468335fd6eb935e330eb3197b25.gif",
    github: "https://github.com/Laxmirlola/AI-Powered-Email-Reply-Generator",
    // TODO(Laxmirlola): add the live demo URL here as `link` once it is deployed.
    techs: ["React", "Spring Boot", "Java", "REST API", "Material-UI", "Gemini API"],
  },
  {
    id: 3,
    title: "Videfy: Real-Time Video Conferencing App",
    description:
      "A real-time platform for multi-user video and audio calls built with WebRTC and Socket.IO, with JWT authentication, screen sharing, guest join and MongoDB-backed meeting history.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    titleClassName: "justify-start",
    img: "https://i.pinimg.com/736x/c7/de/01/c7de016c811fa5fae9d7120402f27645.jpg",
    link: "https://videfy-frontend.onrender.com/",
    // TODO(Laxmirlola): add the GitHub repo URL here as `github`.
    techs: ["WebRTC", "Socket.IO", "React", "Node.js", "MongoDB", "JWT"],
  },
  {
    id: 4,
    title: "VistaStay: Full Stack Marketplace Platform",
    description:
      "An Airbnb-style marketplace to list, search, review and save stays. Node.js and Express in an MVC structure with MongoDB, Passport.js session authentication, server-rendered EJS views and a Gemini-powered chat assistant.",
    className: "lg:col-span-5 md:col-span-6 md:row-span-1",
    titleClassName: "justify-center",
    img: "https://i.pinimg.com/originals/be/f4/1a/bef41a7d5a877841bbf7d8f9f0d42f14.gif",
    github: "https://github.com/Laxmirlola/VistaStay",
    link: "https://vistastay-mei3.onrender.com/listings",
    techs: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap", "Passport.js", "Gemini API"],
  },
];

export const workExperience = [
  {
    id: 1,
    company: "Elabs (IT & Web Society), KIIT",
    title: "Student Coordinator",
    desc: "Organised and ran Game Development and IoT workshops for 100+ participants, handling end-to-end coordination and live participant questions. Oversaw the society's daily operations, coordinating 20+ team members and external vendors.",
    className: "md:col-span-2",
    location: "Bhubaneswar, Odisha",
    period: "Jan 2024 - Jan 2026",
    skills: ["Event Management", "Team Coordination", "Game Development", "IoT"],
  },
  {
    id: 2,
    company: "Intel Unnati Industrial Training",
    title: "Industrial Trainee",
    desc: "Industrial training in the field of Integrated Common Services to Common People.",
    className: "md:col-span-2",
    location: "",
    period: "May 2024 - Jul 2024",
    skills: [],
  },
];

export const education = {
  school: "Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2022 - 2026",
  grade: "CGPA 8.66",
};

export const contactEmail = "laxmirlolabehera@gmail.com";

export const socialMedia = [
  {
    id: 1,
    img: "/assets/git.svg",
    label: "GitHub",
    link: "https://github.com/Laxmirlola",
  },
  {
    id: 2,
    img: "/assets/linkedin.svg",
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/laxmirlola-behera/",
  },
  {
    id: 3,
    img: "/assets/send.svg",
    label: "Email",
    link: `mailto:${contactEmail}`,
  },
];

export const skills = ["React", "Redux", "NodeJS", "NextJS", "Tailwind"];
