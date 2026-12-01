// Portfolio content. Edit this file to update the site.

export const personalInfo = {
  name: "Muhammad Abdullah Asim",
  role: "Computer Science student at Western University",
  headline: "I build machine learning models and the AI agents that act on them.",
  shortBio:
    "Backend-focused developer working in Python, FastAPI, and React. My recent work pairs trained models with tool-calling agents that explain their decisions with real numbers.",
  email: "mabdullahasim@hotmail.com",
  github: "https://github.com/mabdullahasim",
  linkedin: "https://linkedin.com/in/muhammad-abdullah-asim-0417972a9/",
  status: "Looking for co-op and internship roles",
};

// A real decision returned by the Fraud Detection Agent, shown in the hero.
export const featuredDecision = {
  merchant: "Kuhn LLC",
  amount: "$836.83",
  when: "Sep 24, 2020 at 22:59",
  category: "Misc, online",
  score: 1.0,
  action: "Alert",
  risk: "High risk",
  reason:
    "The card has 7 charges in the past 24 hours out of only 10 total, and this one came 16 minutes after the last, at a merchant it has never used. The $836.83 amount, 80% night share and 40% online misc share look normal only because the recent burst makes up most of the history.",
  // Tool calls the agent made on this charge, replayed in the hero.
  trace: [
    { tool: "score_transaction", result: "fraud_probability: 1.0" },
    {
      tool: "get_transaction_facts",
      result: "past_charge_count: 10, charges_past_24h: 7, hours_since_last_charge: 0.27, card_night_share: 0.8, card_category_share: 0.4",
    },
    { tool: "check_merchant", result: "seen_before: false, past_visits: 0" },
  ],
};

export const aboutContent = {
  bio: "I am a Computer Science student at Western University with a strong interest in machine learning, backend development, APIs, authentication systems, and full stack projects. I enjoy solving complex, data driven problems and building applications where ML models and backend systems work together to make a real impact.",
  interests: ["Python", "FastAPI", "React", "SQL", "API Development", "Machine Learning Models", "AI Agents"],
};

export const education = [
  {
    institution: "Western University",
    degree: "BSc in Computer Science",
    period: "2023 – 2028",
    location: "London, ON",
  },
];

export const relevantCoursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Systems",
  "Machine Learning",
  "Data Science",
  "Computer Networks",
];

export type Metric = { value: string; label: string };

export type Project = {
  title: string;
  period: string;
  summary: string;
  description: string[];
  technologies: string[];
  github: string;
  featured?: boolean;
  metrics?: Metric[];
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    title: "Fraud Detection Agent",
    period: "September 2026 – November 2026",
    featured: true,
    summary:
      "A fraud model scores every card transaction. A Claude agent investigates each flagged charge with its own tools and decides to approve, review, or alert, with a reason that cites the card's numbers.",
    metrics: [
      { value: "90%", label: "precision on a 277K-transaction holdout" },
      { value: "73%", label: "recall on the same holdout" },
      { value: "8 of 10", label: "fraud cases escalated by the agent, 0 false alarms" },
    ],
    image: "fraud-agent-review.jpg",
    imageAlt: "Review queue with the agent's Alert decision and reason for a flagged charge",
    description: [
      "Trained and compared Isolation Forest, Random Forest, and XGBoost fraud models on 1.8M card transactions. The final Random Forest reached 90% precision and 73% recall on a 277K-transaction holdout separated by date.",
      "Engineered a late-night feature and removed weak inputs, raising the unsupervised baseline's F1 from 0.17 to 0.43. Replaced location and demographic inputs with card-relative features, so the final model runs on any feed with card ID, amount, time, and category, with F1 changing only from 0.82 to 0.81.",
      "Built a Claude tool-calling agent that investigates each flagged charge with four tools (model score, card history, duplicate charges, merchant history) and returns an approve, review, or alert decision citing specific numbers. On a 20-transaction labeled sample, it escalated 8 of 10 fraud cases and approved all 10 legitimate charges.",
      "Served the model and agent through FastAPI with SQLite storage, and built a React and TypeScript review queue where reviewers confirm or reject decisions, saving labels for retraining.",
    ],
    technologies: ["Python", "Scikit-learn", "Anthropic API", "FastAPI", "SQLite", "React", "TypeScript"],
    github: "https://github.com/mabdullahasim/FraudAgent",
  },
  {
    title: "Customer Insights Dashboard",
    period: "August 2025 – October 2025",
    summary:
      "A FastAPI and React dashboard that serves churn predictions, customer segments, and review sentiment behind OAuth2 and JWT.",
    description: [
      "Built RESTful backend services using Python and FastAPI to handle data ingestion, transform and serve customer data for analytics and reporting.",
      "Designed relational database schemas and wrote SQL queries for filtering, aggregation, and reporting on customer data that fed the analytics dashboard.",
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
    summary:
      "A scheduled bot that pulls market data at open, midday, and close, and posts OpenAI-written summaries to Twitter.",
    description: [
      "Built an automated stock market insights bot that posts updates at market open, mid day and close.",
      "Designed an end to end data pipeline that fetches real time market data using yfinance and web scraping, then aggregates and filters it for reporting.",
      "Used the OpenAI API to generate concise, human-readable summaries of market movements, using prompt engineering to control tone, length and focus.",
      "Deployed the bot on AWS Lambda with EventBridge scheduling and Twitter integration via Tweepy.",
    ],
    technologies: ["Python", "AWS Lambda", "EventBridge", "OpenAI API", "Tweepy"],
    github: "https://github.com/mabdullahasim/stock-market-twitter-bot",
  },
  {
    title: "Task Management System",
    period: "January 2026 – Present",
    summary:
      "A command-line task manager in C++ with projects, tasks, and users, plus status tracking, priority filtering, and assignment.",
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
    technologies: ["Python", "Anthropic API", "AWS Lambda", "SQL", "FastAPI"],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "C++"],
  "Machine learning and AI": ["Scikit-learn", "XGBoost", "TensorFlow", "NumPy", "Pandas", "Anthropic API", "OpenAI API"],
  "Frameworks and libraries": ["FastAPI", "React", "Node.js", "SQLAlchemy", "Recharts", "OAuth2"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  Tools: ["Git", "GitHub", "Docker", "VS Code", "Postman", "AWS", "Azure"],
};
