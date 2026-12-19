export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Education", link: "#education" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "JavaScript", "Python", "C#"] },
  {
    title: "Backend",
    items: ["Spring Boot", "Node JS", "Express JS", "REST API", "Microservices Architecture"],
  },
  { title: "Frontend", items: ["React JS", "Redux"] },
  { title: "Databases", items: ["MySQL", "MongoDB"] },
  {
    title: "Cloud, DevOps & Testing",
    items: ["AWS", "CI/CD (GitHub Actions)", "Unit Testing (JUnit, Jest)", "Postman", "Git & GitHub"],
  },
  { title: "AI & Data", items: ["Machine Learning", "Data Analytics"] },
  { title: "Core CS", items: ["OOPS", "DBMS", "Operating Systems", "SDLC"] },
];

export const projects = [
  {
    id: 1,
    title: "VeriFact AI: AI-Powered Fake News Verifier",
    description:
      "A REST-based AI engine built with FastAPI and React that checks claims against 72k+ news articles using a RAG pipeline with FAISS. Unit tests and CI/CD workflows on GitHub Actions keep it reliable in production. 🔍",
    className: "lg:col-span-3 md:col-span-6 md:row-span-2 lg:min-h-[60vh]",
    titleClassName: "justify-end",
    img: "https://i.pinimg.com/originals/84/f6/d1/84f6d14f1f88d34d3956150d19060d3a.gif",
    github: "https://github.com/Laxmirlola/verifact-ai",
    techs: [
      "Python",
      "FastAPI",
      "React",
      "RAG",
      "FAISS",
      "Unit Testing",
      "GitHub Actions",
    ],
  },
  {
    id: 2,
    title: "AI-Powered Email Reply Generator",
    description:
      "A full-stack app that drafts email replies with LLM-based AI APIs, built on React, Spring Boot, REST APIs and Material-UI. It automates high-volume correspondence to speed up response times, like a real client-support desk. ✉️",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    titleClassName: "justify-start",
    img: "https://i.pinimg.com/originals/54/b5/24/54b52468335fd6eb935e330eb3197b25.gif",
    github: "https://github.com/Laxmirlola/AI-Powered-Email-Reply-Generator",
    techs: ["React", "Spring Boot", "Java", "REST API", "Material-UI", "LLM APIs"],
  },
  {
    id: 3,
    title: "Videfy: Real-Time Video Conferencing App",
    description:
      "A low-latency platform for multi-user video and audio calls built with WebRTC and Socket.IO. It has JWT authentication, screen sharing and MongoDB-backed meeting history, with optimised peer-to-peer workflows for stable connections. 🎥",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    titleClassName: "justify-start",
    img: "https://i.pinimg.com/736x/c7/de/01/c7de016c811fa5fae9d7120402f27645.jpg",
    link: "https://videfy-frontend.onrender.com/",
    techs: ["WebRTC", "Socket.IO", "React", "Node JS", "MongoDB", "JWT"],
  },
  {
    id: 4,
    title: "VistaStay: Full Stack Marketplace Platform",
    description:
      "A MERN-stack marketplace for listing, exploring and booking stays, built with modular OOP patterns. Optimised RESTful APIs cut data-retrieval latency, and AI-driven recommendations personalise what each user sees. 🏡",
    className: "lg:col-span-5 md:col-span-6 md:row-span-1",
    titleClassName: "justify-center",
    img: "https://i.pinimg.com/originals/be/f4/1a/bef41a7d5a877841bbf7d8f9f0d42f14.gif",
    github: "https://github.com/Laxmirlola/VistaStay",
    link: "https://vistastay-mei3.onrender.com/listings",
    techs: ["MongoDB", "Express JS", "React", "Node JS", "REST API", "AI Recommendations"],
  },
];

export const education = [
  {
    id: 1,
    institute: "Kalinga Institute of Industrial Technology (KIIT)",
    degree: "B.Tech, Computer Science & Engineering",
    score: "CGPA 8.66",
    period: "2022 - 2026",
    location: "Bhubaneswar, Odisha",
  },
  {
    id: 2,
    institute: "Vyasanagar Public School (CBSE)",
    degree: "Senior Secondary (Class XII)",
    score: "90.8%",
    period: "2020 - 2022",
    location: "Jajpur, Odisha",
  },
  {
    id: 3,
    institute: "Stewart School (ICSE)",
    degree: "Secondary (Class X)",
    score: "90.3%",
    period: "2020",
    location: "Jajpur, Odisha",
  },
];

export const certifications = [
  {
    id: 1,
    name: "Intel Unnati Industrial Training",
    detail: "Field: Integrated Common Services to Common People (May 2024 - July 2024)",
  },
  {
    id: 2,
    name: "Full Stack Web Developer Course",
    detail: "LinkedIn Learning",
  },
];

export const contactEmail = "laxmirlolabehera@gmail.com";

export const workExperience = [
  {
    id: 1,
    company: "Elabs, KIIT",
    title: "Student Coordinator",
    desc: "IT and Web Society at KIIT. Organised and facilitated Game Development and IoT workshops for 100+ participants, handling end-to-end coordination and real-time participant queries. Oversaw the society's daily operations, coordinating 20+ team members and external vendors for smooth event execution.",
    className: "md:col-span-2",
    location: "Bhubaneswar, Odisha",
    period: "Jan 2024 - Jan 2026",
    skills: ["Event Management", "Team Coordination", "Game Development", "IoT"],
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "assets/git.svg",
    link: "https://github.com/Laxmirlola",
  },
  {
    id: 2,
    img: "assets/linkedin.svg",
    link: "https://www.linkedin.com/in/laxmirlola-behera/",
  },
];


