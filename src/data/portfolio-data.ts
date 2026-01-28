// Portfolio Data Configuration
// Easy to update all content from this single file

export const personalInfo = {
  name: "Muhammad Abdullah Asim",
  tagline: "CS Student & Aspiring Software Developer",
  shortBio: "Backend-focused full-stack developer passionate about building robust APIs and scalable applications.",
  email: "mabdullahasim@hotmail.com",
  github: "https://github.com/mabdullahasim",
  linkedin: "https://linkedin.com/in/muhammad-abdullah-asim-0417972a9/",
};

export const aboutContent = {
  bio: "I am a Computer Science student at Western University with a strong interest in machine learning, backend development, APIs, authentication systems, and full stack projects. I enjoy solving complex, data driven problems and building applications where ML models and backend systems work together to make a real impact.",
  interests: ["Python", "FastAPI", "React", "SQL", "API Development", "Machine Learning Models"],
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
  "Machine Learning",
  "Data Science",
  "Computer Networks",
  // Add more courses as needed
];

export const projects = [
  {
    title: "Customer Insights Dashboard",
    description: [
      "Built RESTful backend services using Python and FastAPI to handle data ingestion, analytics processing, and secure access.",
      "Designed database schemas and wrote SQL queries for filtering, aggregation and reporting across customer datasets.",
      "Implemented machine learning features for churn prediction and customer segmentation.",
      "Analyzed 1,000+ customer records and reduced manual Excel reporting time by 30%.",
      "Implemented OAuth2 and JWT authentication to secure APIs and user access.",
      "Implemented frontend components with backend APIs to deliver interactive dashboards."
    ],
    technologies: ["Python", "React", "TypeScript", "OAuth2", "AWS", "FastAPI", "TensorFlow", "SQL", "Pandas", "NumPy", "SqlAlchemy"],
    github: "https://github.com/mabdullahasim/customer-insights-dashboard",
  },
  {
    title: "Automated Stock Market Twitter Bot",
    description: [
      "Built a Python bot that automated financial updates on Twitter at market open, mid day, and close.",
      "Applied prompt engineering with the OpenAI API to generate concise, engaging news summaries tailored for Twitter audiences.",
      "Integrated YFinance APIs and web scraping to track top gainers, losers, and high-volume stocks.",
      "Deployed on AWS Lambda with EventBridge scheduling, fully automating posting and eliminating manual effort."
    ],
    technologies: ["Python", "AWS", "OpenAI API"],
    github: "https://github.com/mabdullahasim/stock-market-twitter-bot",
  },
];

export const experience = [
  {
    company: "Asim Nazir CPA Professional Corporation",
    role: "Software Development Intern",
    period: "May 2025 – August 2025",
    responsibilities: [
      "Developed and maintained backend services and internal web applications using Python, React, and AWS to support financial reporting and operational workflows.",
      "Built and Integrated REST APIs for client data synchronization across bookkeeping, payroll, and reconciliation systems, improving efficiency and data accuracy.",
      "Optimized SQL queries for data entry, validation, and reconciliation of client transactions, ensuring accuracy.",
      "Assisted in developing a program that reduced manual entry by 35% for recurring transactions.",
    ],
    technologies: ["Python", "React", "JavaScript", "FastAPI", "PostgreSQL", "Git"],
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "C++"],
  frameworks: ["stickit-learn","TensorFlow","FastAPI", "React", "Node.js", "NumPy", "Pandas", "SQLAlchemy", "Recharts", "OAuth2"],
  databases: ["PostgreSQL", "MySQL", "MongoDB",],
  tools: ["Git", "GitHub", "Docker", "VS Code", "Postman", "AWS", "Azure"],
};

export const tickerItems = [
  { type: "github", text: "GitHub", link: personalInfo.github },
  { type: "linkedin", text: "LinkedIn", link: personalInfo.linkedin },
  { type: "email", text: personalInfo.email, link: `mailto:${personalInfo.email}` },
  { type: "status", text: "✨ Open to Internships" },
];
