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
    period: "August 2025 – October 2025",
    description: [
      "Built RESTful backend services using Python and FastAPI to handle data ingestion, transform and serve customer data for analytics and reporting.",
      "Designed relational database schemas and wrote SQL queries for filtering, aggregation and reporting across large customer datasets (1000+ records).",
      "Developed and trained ML models with Scikit-Learn for churn prediction and customer segmentation including feature engineering and basic hyperparameter tuning.",
      "Implemented sentiment analysis on customer reviews to quantify satisfaction and surface at risk segments, integrating sentiment scores into dashboards and reports.",
      "Secured APIs with OAuth2 and JWT and integrated backend endpoints with a React dashboard for interactive exploration of model outputs.",
    ],
    technologies: ["React", "TypeScript", "Python", "FastAPI", "SQL", "AWS"],
    github: "https://github.com/mabdullahasim/customer-insights-dashboard",
  },
  {
    title: "Stock Market Twitter Bot",
    period: "August 2025 – September 2025",
    description: [
      "Built and automated stock market insights bot that posts updates at market open, mid day and close.",
      "Designed an end to end data pipeline that fetches real time market data using yfinance and web scraping, then aggregates and filters it for reporting.",
      "Used the OpenAI API to generate concise, human-readable summaries of market movements, using prompt engineering to control tone, length and focus.",
      "Deployed the bot on AWS Lambda with EventBridge scheduling and Twitter integration via Tweepy.",
    ],
    technologies: ["Python", "EventBridge", "OpenAI API", "Tweepy"],
    github: "https://github.com/mabdullahasim/stock-market-twitter-bot",
  },
  {
    title: "Task Management System",
    period: "January 2026 – Present",
    description: [
      "Designed and implemented a CLI-based task management system in C++ using OOP principles.",
      "Architected multi-entry relational structure (Projects to Tasks to Users) with status tracking, priority filtering and assignment logic.",
    ],
    technologies: ["C++"],
    github: "https://github.com/mabdullahasim/Task-Management-System",
  },
];

export const experience = [
  {
    company: "Asim Nazir CPA Professional Corporation",
    role: "AI Agent Developer",
    period: "May 2025 – August 2025",
    location: "Mississauga, ON",
    responsibilities: [
      "Developed and deployed AI-assisted automation agents using Python and AWS to support financial reporting and workflows.",
      "Built and integrated REST APIs for client data synchronization across bookkeeping, payroll, and reconciliation systems, improving efficiency and data accuracy.",
      "Optimized SQL pipelines for data ingestion, validation, and reconciliation to support AI-driven reporting workflows.",
      "Built an intelligent automation agent that reduced manual data entry by 35% for recurring transactions.",
    ],
    technologies: ["Python", "OpenAI API", "AWS Lambda", "SQL", "FastAPI"],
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
