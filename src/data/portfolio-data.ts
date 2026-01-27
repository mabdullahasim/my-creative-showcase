// Portfolio Data Configuration
// Easy to update all content from this single file

export const personalInfo = {
  name: "Muhammad Abdullah Asim",
  tagline: "CS Student & Aspiring Software Developer",
  shortBio: "Backend-focused full-stack developer passionate about building robust APIs and scalable applications.",
  email: "your.email@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
};

export const aboutContent = {
  bio: "I am a Computer Science student at Western University with a strong interest in backend development, APIs, authentication systems, and full-stack projects. I enjoy solving complex problems and building applications that make a real impact.",
  interests: ["Python", "FastAPI", "React", "SQL", "API Development", "Authentication Systems"],
};

export const education = [
  {
    institution: "Western University",
    degree: "BSc in Computer Science",
    period: "2023 – 2028",
    logo: "/western-logo.png", // We'll use a text fallback
  },
];

export const relevantCoursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Systems",
  "Web Development",
  "Software Engineering",
  "Computer Networks",
  // Add more courses as needed
];

export const projects = [
  {
    title: "Project Name 1",
    description: "A brief description of what this project does and the problem it solves. Explain the key features and functionality.",
    technologies: ["Python", "FastAPI", "PostgreSQL"],
    github: "https://github.com/yourusername/project1",
  },
  {
    title: "Project Name 2",
    description: "Another project description highlighting the main features, architecture decisions, and impact.",
    technologies: ["React", "TypeScript", "TailwindCSS"],
    github: "https://github.com/yourusername/project2",
  },
  {
    title: "Project Name 3",
    description: "Description of the third project, focusing on technical challenges overcome and technologies used.",
    technologies: ["Python", "SQL", "REST API"],
    github: "https://github.com/yourusername/project3",
  },
  {
    title: "Project Name 4",
    description: "A fourth project showcasing different skills or technologies. Can be a personal or academic project.",
    technologies: ["JavaScript", "Node.js", "MongoDB"],
    github: "https://github.com/yourusername/project4",
  },
];

export const experience = [
  {
    company: "Company Name",
    role: "Software Development Intern",
    period: "May 2024 – August 2024",
    responsibilities: [
      "Developed and maintained RESTful APIs using Python and FastAPI",
      "Collaborated with the team to implement new features and fix bugs",
      "Participated in code reviews and contributed to improving code quality",
      "Worked with databases and optimized query performance",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "Git"],
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "HTML/CSS"],
  frameworks: ["FastAPI", "React", "Node.js", "Express", "TailwindCSS"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  tools: ["Git", "GitHub", "Docker", "VS Code", "Postman", "Linux"],
};

export const tickerItems = [
  { type: "github", text: "GitHub", link: personalInfo.github },
  { type: "linkedin", text: "LinkedIn", link: personalInfo.linkedin },
  { type: "email", text: personalInfo.email, link: `mailto:${personalInfo.email}` },
  { type: "status", text: "✨ Open to Internships" },
];
