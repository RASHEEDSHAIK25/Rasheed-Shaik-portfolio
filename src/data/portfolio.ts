import type {
  CareerRoleConfig,
  CareerRoleId,
  Project,
  ProfileBase,
  ResumeOption,
  LinkedInHighlight,
} from "@/types/portfolio";

export const profile: ProfileBase = {
  name: "Shaik Rasheed Baba",
  shortName: "Rasheed",
  email: "rasheedshailk9959@gmail.com",
  phone: "+91 9346761582",
  location: "Hyderabad, India",
  github: "https://github.com/RASHEEDSHAIK25",
  linkedin: "https://www.linkedin.com/in/rasheed-baba-shaik-72067a253/",
  image: "/profile.png",
};

/** Short rotating lines shown in hero — factual, no fabricated metrics */
export const heroTechLines = [
  "B.E. Data Science · GPA 8.0 · Hyderabad",
  "RAG Systems · FAISS · SentenceTransformers",
  "XGBoost Pipelines · 85.8% Recall Churn Model",
  "Edge AI Vision · YOLOv8 · MediaPipe",
  "Open to Work · Immediate Joiner",
];

export const resumes: ResumeOption[] = [
  {
    id: "data-analyst",
    label: "Data Science & Analytics",
    description: "ML pipelines, analytics, SQL, Power BI & dashboards",
    path: "/resume-data-science.pdf",
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    id: "full",
    label: "Data Engineer",
    description: "ETL, PySpark, data pipelines & data modeling",
    path: "/resume-data-engineer.pdf",
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    id: "ml-engineer",
    label: "AI / ML & GenAI Engineer",
    description: "LLMs, RAG, deep learning, computer vision & MLOps",
    path: "/resume-ai-ml.pdf",
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
];

export const careerRoles: CareerRoleConfig[] = [
  {
    id: "data-science",
    label: "Data Science",
    shortLabel: "Data Science",
    title: "Data Science & AI Engineer",
    tagline:
      "Recent B.E. Data Science graduate building end-to-end AI systems — RAG pipelines, ML models, and edge vision. Actively expanding into Data Engineering.",
    bio: "I build AI systems that solve real problems — from RAG chatbots and churn prediction models to edge computer vision. B.E. Data Science graduate (GPA 8.0) with internship experience at Elevate Labs and hands-on project implementations across the full ML stack.",
    badge: "Open to Work · Data Science & AI",
    statusCard: "Available · Immediate Joiner",
    aboutTitle: "Building AI systems that work",
    aboutSubtitle:
      "B.E. Data Science (GPA 8.0) · Elevate Labs intern · Currently expanding into Data Engineering.",
    projectsTitle: "AI, ML & Data Projects",
    projectsSubtitle:
      "Hands-on projects with real implementations, documented code, and honest metrics.",
    contactSubtitle:
      "Seeking entry-level roles in Data Science, AI/ML Engineering, or Analytics.",
    primaryResumeId: "full",
    stats: [
      { label: "GPA", value: "8.0" },
      { label: "Recall", value: "85.8%" },
      { label: "Notice", value: "Immediate" },
    ],
    featuredProjectSlugs: [
      "rag-ai-chatbot",
      "customer-churn-prediction",
      "safehome-guardian",
      "resume-screening-nlp",
    ],
    accent: "cyan",
  },
  {
    id: "data-analyst",
    label: "Data Analyst",
    shortLabel: "Data Analyst",
    title: "Data Analyst",
    tagline:
      "Recent graduate with internship experience at Elevate Labs — delivering dashboards, automated reports, and ML-backed retention analysis.",
    bio: "Data Analyst with hands-on internship experience at Elevate Labs. Proficient in SQL, Python, Power BI, and predictive ML. Skilled at translating business questions into actionable dashboards and clear KPI reporting.",
    badge: "Open to Work · Data Analytics",
    statusCard: "Elevate Labs Intern · Immediate Joiner",
    aboutTitle: "Analytics that drive decisions",
    aboutSubtitle:
      "Internship at Elevate Labs · SQL, Power BI, Python · Automated reporting.",
    projectsTitle: "Analytics & ML Projects",
    projectsSubtitle:
      "Dashboards, SQL analysis, and retention ML from real project work.",
    contactSubtitle:
      "Seeking Entry-Level Data Analyst, Junior BI Analyst, or Analytics roles.",
    primaryResumeId: "data-analyst",
    stats: [
      { label: "Efficiency", value: "+20%" },
      { label: "Recall", value: "85.8%" },
      { label: "Notice", value: "Immediate" },
    ],
    featuredProjectSlugs: [
      "customer-churn-prediction",
      "resume-screening-nlp",
      "sales-dashboard",
      "sql-analysis",
    ],
    accent: "violet",
  },
  {
    id: "ai-ml",
    label: "AI / ML Engineer",
    shortLabel: "AI/ML",
    title: "Junior AI / ML Engineer",
    tagline:
      "Building AI systems with RAG, dense vector search, edge computer vision, and NLP — recognized by Google Developer Groups (Code Vipassana Award 2025).",
    bio: "Junior AI/ML Engineer with hands-on project implementations: FAISS dense vector retrieval, YOLOv8 + MediaPipe edge vision, TF-IDF NLP pipelines, and FastAPI/Streamlit deployments. GDG Code Vipassana Award for agentic AI on Google Cloud.",
    badge: "Open to Work · AI/ML Engineering",
    statusCard: "GDG Award Winner · Immediate Joiner",
    aboutTitle: "AI engineering from idea to implementation",
    aboutSubtitle:
      "Vector retrieval · Computer Vision · NLP Pipelines · GDG Award 2025.",
    projectsTitle: "AI/ML Engineering Projects",
    projectsSubtitle:
      "Dense vector search, computer vision, NLP, and agentic AI implementations.",
    contactSubtitle:
      "Seeking Junior AI/ML Engineer, Associate ML Engineer, or AI Developer roles.",
    primaryResumeId: "ml-engineer",
    stats: [
      { label: "Projects", value: "10+" },
      { label: "GPA", value: "8.0" },
      { label: "Notice", value: "Immediate" },
    ],
    featuredProjectSlugs: [
      "rag-ai-chatbot",
      "safehome-guardian",
      "resume-screening-nlp",
      "customer-churn-prediction",
    ],
    accent: "amber",
  },
];

export const careerJourney = [
  {
    year: "2021",
    title: "Diploma · EEE (8.70 GPA)",
    detail: "Mother Teresa Institute — mathematical & engineering foundation",
  },
  {
    year: "2023",
    title: "B.E. Data Science (8.00 GPA)",
    detail:
      "Sri Indu Institute — specialization in Data Science & Machine Learning",
  },
  {
    year: "2025",
    title: "Data Analyst Intern",
    detail:
      "Elevate Labs — dashboards, automated reporting, stakeholder analytics",
  },
  {
    year: "Now",
    title: "AI/ML Builder · Data Engineering Student",
    detail:
      "Shipping RAG, churn ML, edge vision; learning PySpark, Databricks, ETL",
  },
  {
    year: "Target",
    title: "Entry-Level Full-Time Role",
    detail:
      "Data Scientist · AI/ML Engineer · Data Analyst · Immediate joiner",
  },
];

export const education = [
  {
    school: "Sri Indu Institute of Engineering and Technology",
    degree: "B.E. Data Science",
    gpa: "8.00",
    location: "Hyderabad, India",
    period: "2023 – 2026",
    highlights: [
      "Specialization in Machine Learning, Data Science & AI",
      "Final-year projects: Enterprise RAG, Edge AI Vision System",
    ],
  },
  {
    school: "Mother Teresa Institute of Science and Technology",
    degree: "Diploma, Electrical & Electronics Engineering",
    gpa: "8.70",
    location: "Sathupally, India",
    period: "2021 – 2023",
    highlights: ["Strong mathematical & engineering foundation"],
  },
];

export const experience = [
  {
    role: "Data Analyst Intern",
    company: "Elevate Labs",
    period: "Apr 2025 – Present",
    highlights: [
      "Cut data collection and reporting time by 20% through streamlined procedures and automated workflows.",
      "Drove 15% productivity gains via process improvements across the analytics team.",
      "Built dashboards and insights for mental-fitness products.",
      "Collaborated with 3+ cross-functional teams on data requirements and project scope.",
      "Delivered 15+ stakeholder reports with actionable recommendations.",
    ],
  },
  {
    role: "Technology Intern",
    company: "Edunet Foundation (Microsoft · SAP · AICTE)",
    period: "Jan 2025 – Feb 2025",
    highlights: [
      "Completed virtual technology internship in partnership with Microsoft, SAP, and AICTE.",
      "Worked on applied machine learning projects with industry mentors.",
      "Strengthened problem-solving and collaborative development skills.",
    ],
  },
];

/** Skill categories — 8 groups per requirement. No progress bars. */
export const skillGroups = [
  {
    label: "Programming",
    skills: ["Python", "SQL", "HTML", "CSS"],
  },
  {
    label: "Data Science & Analytics",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "Tableau",
      "Excel",
    ],
  },
  {
    label: "Machine Learning",
    skills: [
      "XGBoost",
      "Logistic Regression",
      "Random Forest",
      "Classification",
      "Regression",
      "Feature Engineering",
      "Model Evaluation",
      "Threshold Tuning",
    ],
  },
  {
    label: "Generative AI & NLP",
    skills: [
      "RAG (Retrieval-Augmented Generation)",
      "FAISS Vector Search",
      "SentenceTransformers",
      "LLMs (Gemini, OpenAI, Claude)",
      "Prompt Engineering",
      "TF-IDF",
      "NLTK",
      "Embeddings",
    ],
  },
  {
    label: "Deep Learning & Computer Vision",
    skills: [
      "TensorFlow",
      "CNNs",
      "Transfer Learning (VGG16, ResNet)",
      "YOLOv8",
      "MediaPipe",
      "OpenCV",
      "Grad-CAM",
    ],
  },
  {
    label: "Application Development",
    skills: ["Streamlit", "FastAPI", "Flask", "REST APIs"],
  },
  {
    label: "Databases & Developer Tools",
    skills: ["MySQL", "SQLite", "Git", "GitHub", "Jupyter", "Google Colab"],
  },
  {
    label: "Data Engineering — Learning",
    skills: [
      "PySpark (studying)",
      "Apache Spark (studying)",
      "ETL Concepts (studying)",
      "Data Modeling (studying)",
      "Databricks (planned)",
      "Delta Lake (planned)",
      "Airflow (planned)",
    ],
    isLearning: true,
  },
];

/** Data Engineering learning journey — factual status only */
export const deTopics = [
  {
    id: "python-sql",
    name: "Python & SQL",
    description:
      "Core programming languages used across all projects. SQL for analysis, Python for pipelines and ML.",
    status: "demonstrated" as const,
  },
  {
    id: "pandas",
    name: "Pandas & Data Transformation",
    description:
      "DataFrame operations, data cleaning, feature engineering — applied in every project.",
    status: "demonstrated" as const,
  },
  {
    id: "etl-concepts",
    name: "ETL / ELT Concepts",
    description:
      "Extract-Transform-Load patterns studied via Google Cloud Analytics and Infosys Springboard courses.",
    status: "studying" as const,
  },
  {
    id: "data-modeling",
    name: "Data Modeling",
    description:
      "Relational schema design, normalization, and analytical data modeling concepts.",
    status: "studying" as const,
  },
  {
    id: "pyspark",
    name: "PySpark & Apache Spark",
    description:
      "Distributed data processing for large-scale ML workflows — actively working through foundational material.",
    status: "studying" as const,
  },
  {
    id: "databricks",
    name: "Databricks & Lakehouse",
    description:
      "Unified analytics platform, Delta Lake, and MLflow integration — planned next learning milestone.",
    status: "planned" as const,
  },
  {
    id: "orchestration",
    name: "Workflow Orchestration",
    description:
      "Apache Airflow and scheduling concepts for production data pipelines — planned learning.",
    status: "planned" as const,
  },
  {
    id: "cloud-de",
    name: "Cloud Data Engineering",
    description:
      "GCP BigQuery, Cloud Storage, and data pipeline services — planned after Spark fundamentals.",
    status: "planned" as const,
  },
];

export const projects: Project[] = [
  {
    slug: "rag-ai-chatbot",
    title: "Enterprise AI Chatbot with RAG",
    description:
      "Conversational QA system using FAISS dense vector indexing (IndexFlatIP), HuggingFace SentenceTransformers (384-d embeddings), and MMR diversity retrieval. Retrieves relevant document chunks and grounds answers with cited evidence to reduce unsupported outputs.",
    problem:
      "Enterprise knowledge is locked in unstructured documents. Users spend hours searching for answers across large document sets.",
    solution:
      "Built a RAG pipeline that embeds documents into a FAISS index, retrieves semantically similar chunks with MMR reranking, and feeds them as grounded context to an LLM — producing cited, document-backed answers.",
    tech: ["Python", "FAISS", "SentenceTransformers", "RAG", "Streamlit", "Gemini API"],
    metrics: "Dense vector retrieval · MMR reranking · cited responses",
    github: "https://github.com/RASHEEDSHAIK25/Resume-screening-and-Ranking-System",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction Pipeline",
    description:
      "End-to-end ML pipeline with domain feature engineering, class-balanced XGBoost tuned for high recall (85.8% at 0.35 threshold, AUC 0.841), and an interactive Streamlit dashboard with what-if simulation for retention teams.",
    problem:
      "Telecom companies lose revenue to customer churn. Standard accuracy-focused models miss high-risk churners — the most costly group to lose.",
    solution:
      "Engineered domain-specific features, applied SMOTE for class balance, and tuned XGBoost threshold to 0.35 to maximize recall on the churner class. Built a Streamlit dashboard for stakeholder-driven what-if analysis.",
    tech: ["Python", "XGBoost", "Scikit-learn", "Streamlit", "Pandas", "SMOTE"],
    metrics: "85.8% recall · 0.841 AUC",
    github: "https://github.com/RASHEEDSHAIK25/Chrun-Consumer-Prediction",
    featured: true,
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    slug: "safehome-guardian",
    title: "SafeHome Guardian — Edge AI Fall Detection",
    description:
      "Edge-AI monitoring system fusing YOLOv8 person detection with MediaPipe 33-landmark pose kinematics and multi-frame immobility verification for fall detection, streamed via FastAPI SSE to a live dashboard.",
    problem:
      "Elderly individuals living alone face serious risks from undetected falls. Existing solutions are expensive or require invasive wearables.",
    solution:
      "Combined YOLOv8 for person bounding-box detection with MediaPipe skeletal pose analysis. Multi-frame immobility logic reduces false positives. FastAPI SSE streams alerts to a web dashboard in real-time.",
    tech: ["Python", "YOLOv8", "MediaPipe", "Computer Vision", "FastAPI", "OpenCV"],
    metrics: "Real-time pose analysis · multi-frame verification",
    github: "https://github.com/RASHEEDSHAIK25/EdgeAI-for-Indian-Smart-Cities",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "resume-screening-nlp",
    title: "NLP Resume Screening & Candidate Ranker",
    description:
      "Multi-format resume parser (PDF/DOCX) with TF-IDF cosine similarity ranking and a 50+ technical skill taxonomy gap analyzer. Flask dashboard provides recruiters with ranked candidate lists and skill gap reports.",
    problem:
      "Manual resume screening at scale is slow and inconsistent. Recruiters spend significant time on initial filtering before reaching qualified candidates.",
    solution:
      "Built a pipeline that parses PDF/DOCX resumes, extracts skills against a 50+ term taxonomy, and ranks candidates via TF-IDF cosine similarity to the job description. Note: 60% time reduction is an estimate, not a measured production benchmark.",
    tech: ["Python", "NLP", "TF-IDF", "Scikit-learn", "Flask", "PyPDF"],
    metrics: "50+ skill taxonomy · TF-IDF cosine ranking",
    github: "https://github.com/RASHEEDSHAIK25/Resume-screening-and-Ranking-System",
    featured: true,
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    slug: "zensync",
    title: "ZenSync — Facial Emotion Recognition",
    description:
      "Flask web app using MediaPipe face mesh and a TensorFlow CNN for real-time emotion classification across 7 classes (happy, sad, angry, neutral, surprised, fearful, disgusted) with OpenCV video pipeline.",
    problem:
      "Real-time emotion detection for wellness applications requires low-latency processing and accurate multi-class classification.",
    solution:
      "MediaPipe extracts facial landmarks, fed into a TensorFlow CNN trained on FER-2013 for 7-class classification. OpenCV handles video capture; Flask serves the web interface.",
    tech: ["Python", "Flask", "TensorFlow", "OpenCV", "MediaPipe"],
    metrics: "7-class emotion detection · real-time",
    github: "https://github.com/RASHEEDSHAIK25/Zen-Sync",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "sms-spam",
    title: "SMS Spam Classifier",
    description:
      "NLTK preprocessing + TF-IDF on 5,572 UCI SMS messages. Logistic Regression model with 96.59% accuracy, deployed as a Streamlit app for interactive classification.",
    problem: "Spam detection for SMS messages with interpretable, lightweight ML.",
    solution:
      "NLTK stemming + stop-word removal, TF-IDF vectorization, Logistic Regression — 96.59% accuracy on the UCI SMS Spam Collection dataset.",
    tech: ["Python", "NLTK", "Scikit-learn", "Streamlit"],
    metrics: "96.59% accuracy · UCI dataset",
    github: "https://github.com/RASHEEDSHAIK25/spam-classifier",
    featured: false,
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    slug: "breast-ultrasound",
    title: "Breast Ultrasound Classification",
    description:
      "Transfer learning with VGG16 & ResNet50 on the BUSI dataset for 3-class (normal/benign/malignant) classification. Grad-CAM visualization for interpretability. Streamlit interface for model comparison.",
    problem: "Medical image classification for assisting diagnostic workflows.",
    solution:
      "Fine-tuned VGG16 and ResNet50 on BUSI breast ultrasound dataset. Grad-CAM heat maps highlight model attention regions for clinical interpretability.",
    tech: ["TensorFlow", "CNN", "VGG16", "ResNet50", "Grad-CAM", "Streamlit"],
    metrics: "3-class CNN · Grad-CAM interpretability",
    github: "https://github.com/RASHEEDSHAIK25/Mammogram_Abnormal-detection-System",
    featured: false,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "ai-sales-agent",
    title: "AI Sales Automation Agent",
    description:
      "Telegram bot → FastAPI webhook → LLM product suggestions → SQLite order storage. End-to-end agentic sales workflow with multi-step tool use.",
    problem: "Automate initial customer sales interactions via a conversational agent.",
    solution:
      "Telegram bot receives user messages, passes them to FastAPI, queries LLM for product recommendations, and logs interactions to SQLite.",
    tech: ["FastAPI", "LLM", "SQLite", "Telegram"],
    metrics: "End-to-end agentic pipeline",
    github: "https://github.com/RASHEEDSHAIK25/AI-Sales-Automation-Agent",
    featured: false,
    roles: ["ai-ml"],
  },
  {
    slug: "sales-dashboard",
    title: "Sales Insights Dashboard",
    description:
      "Power BI dashboard covering revenue, profit, and trend analysis with slicers, drill-downs, and business-ready visualizations.",
    problem: "Business stakeholders need interactive sales analytics without SQL.",
    solution:
      "Built a Power BI dashboard with DAX measures, date intelligence, and drill-through pages for region/product analysis.",
    tech: ["Power BI", "DAX", "Data Modeling"],
    metrics: "Interactive BI dashboard",
    github: "https://github.com/RASHEEDSHAIK25",
    featured: false,
    roles: ["data-science", "data-analyst"],
  },
  {
    slug: "sql-analysis",
    title: "SQL Data Analysis",
    description:
      "Large-dataset analysis using SQL joins, GROUP BY, window functions, and aggregations to generate trend reports for business decision support.",
    problem: "Extract actionable insights from relational databases at scale.",
    solution:
      "SQL queries with CTEs, window functions (RANK, ROW_NUMBER), and aggregations to build trend and cohort reports.",
    tech: ["SQL", "MySQL"],
    metrics: "Business insights via SQL",
    github: "https://github.com/RASHEEDSHAIK25",
    featured: false,
    roles: ["data-science", "data-analyst"],
  },
  {
    slug: "health-chatbot",
    title: "AI Health Chatbot",
    description:
      "AI-powered health assistant for guided wellness conversations using LLM-backed conversational flows.",
    problem: "Accessible preliminary health guidance via conversational AI.",
    solution:
      "LLM-backed chatbot with structured conversation flows for wellness topics.",
    tech: ["Python", "LLM"],
    metrics: "Conversational AI",
    github: "https://github.com/RASHEEDSHAIK25/Ai-Powered-Health-chat-bot",
    featured: false,
    roles: ["ai-ml"],
  },
];

export const certificates = [
  {
    id: "code-vipassana",
    name: "Exceptional Performance Award — Code Vipassana S9",
    issuer: "Google Developer Groups Cloud Kochi",
    date: "2025",
    category: "award" as const,
    detail:
      "Recognized for agentic applications on Google Cloud: serverless architecture, cloud databases, and open-source integrations.",
    verifyUrl: profile.linkedin,
  },
  {
    id: "gen-ai-hackathon",
    name: "Gen AI Exchange Hackathon 2025",
    issuer: "Google Cloud & Hack2Skill",
    date: "2025",
    category: "hackathon" as const,
    detail:
      'Participated under the theme "Generative AI for Youth Mental Wellness" — building with GCP & GenAI.',
    verifyUrl:
      "https://www.linkedin.com/posts/sk-rasheed-baba-72067a253_honoured-to-have-participated-in-thegen-activity-7419798066637090816-e2XU",
  },
  {
    id: "hackhazards-25",
    name: "HACKHAZARDS '25",
    issuer: "Namespace Comm",
    date: "Mar 2025",
    category: "hackathon" as const,
    detail: "Hackathon participation — innovation & build sprint.",
    verifyUrl:
      "https://certificate.givemycertificate.com/c/0d7e2a65-dc67-4f92-8d22-c8fd45828918",
  },
  {
    id: "infosys-analytics",
    name: "Data Analytics",
    issuer: "Infosys Springboard",
    date: "Jun 2025",
    category: "analytics" as const,
    detail: "ETL, data ecosystem, data gathering, identification, and cleaning for analysis.",
    verifyUrl:
      "https://www.linkedin.com/posts/sk-rasheed-baba-72067a253_ive-been-participating-in-the-infosys-springboard-activity-7383090361918930945--01l",
  },
  {
    id: "gcp-analytics-intro",
    name: "Introduction to Data Analytics on Google Cloud",
    issuer: "Google Cloud Skills Boost",
    date: "Oct 2025",
    category: "cloud" as const,
    detail: "Big data basics, ETL process, and analytics preparation on GCP.",
    verifyUrl:
      "https://cloudskillsboost.google/public_profiles/e8f63c73-07de-47cb-93a6-c15f5905dc0a",
  },
  {
    id: "gcp-skillboost-jul",
    name: "Google Cloud Skills Boost — Advanced Badge",
    issuer: "Google",
    date: "Jul 2025",
    category: "cloud" as const,
    detail: "Hands-on Google Cloud labs and skill badges on Cloud Skills Boost.",
    verifyUrl:
      "https://cloudskillsboost.google/public_profiles/e8f63c73-07de-47cb-93a6-c15f5905dc0a/badges/16936307",
  },
  {
    id: "accenture-forage",
    name: "Data Analytics & Visualization Job Simulation",
    issuer: "Accenture North America (via Forage)",
    date: "Sep 2024",
    category: "simulation" as const,
    detail:
      "Data prep, visualization, and stakeholder-ready insights simulation.",
    verifyUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_jaBurRfZ9pdszDRiy_1725805129532_completion_certificate.pdf",
  },
];

export const linkedInHighlights: LinkedInHighlight[] = [
  {
    id: "gen-ai-exchange",
    title: "Gen AI Exchange Hackathon 2025",
    excerpt:
      "Honoured to participate in the Gen AI Exchange Hackathon by Google Cloud and Hack2Skill — theme: Generative AI for Youth Mental Wellness. Building with GCP and GenAI for real-world impact.",
    date: "2025",
    type: "hackathon" as const,
    linkedinUrl:
      "https://www.linkedin.com/posts/sk-rasheed-baba-72067a253_honoured-to-have-participated-in-thegen-activity-7419798066637090816-e2XU",
    tags: ["Google Cloud", "Gen AI", "Hackathon", "Hack2Skill"],
  },
  {
    id: "rag-chatbot-launch",
    title: "Enterprise RAG Chatbot — Project Post",
    excerpt:
      "Built an enterprise RAG chatbot using FAISS dense vector indexing, SentenceTransformers, and MMR reranking. Shares implementation details and architecture on LinkedIn.",
    date: "2025",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["RAG", "FAISS", "GenAI", "NLP"],
  },
  {
    id: "resume-ranker-launch",
    title: "NLP Resume Screening & Candidate Ranking System",
    excerpt:
      "Built an automated talent screening pipeline parsing PDF/DOCX resumes and scoring candidates against job descriptions via TF-IDF cosine similarity and a 50+ competency taxonomy.",
    date: "Oct 2025",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["NLP", "ResumeParsing", "ScikitLearn", "Flask"],
  },
  {
    id: "safehome-guardian-vision",
    title: "SafeHome Guardian: Edge-AI Fall Detection",
    excerpt:
      "Developed an Edge-AI monitoring system combining YOLOv8 person detection with MediaPipe 33-landmark kinematic pose analysis and multi-frame immobility verification for real-time fall detection.",
    date: "Oct 2025",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["ComputerVision", "YOLOv8", "MediaPipe", "EdgeAI", "FastAPI"],
  },
  {
    id: "elevate-labs-join",
    title: "Joined Elevate Labs as Data Analyst Intern",
    excerpt:
      "Excited to join Elevate Labs — diving into real-world datasets, building dashboards, and contributing to data-driven mental fitness products.",
    date: "Apr 2025",
    type: "internship" as const,
    linkedinUrl: profile.linkedin,
    tags: ["Data Analytics", "Elevate Labs", "Dashboards", "Internship"],
  },
  {
    id: "gdg-vipassana",
    title: "Code Vipassana Season 9 — Exceptional Performance",
    excerpt:
      "Recognized at Google Developer Groups Cloud Kochi for outstanding work on agentic applications using Google Cloud, serverless architecture, and open-source integrations.",
    date: "2025",
    type: "certification" as const,
    linkedinUrl: profile.linkedin,
    tags: ["GDG", "Google Cloud", "Agentic AI", "Award"],
  },
  {
    id: "infosys-springboard",
    title: "Infosys Springboard Virtual Internship 6.0",
    excerpt:
      "Participating in Infosys Springboard Virtual Internship 6.0 — deepening data analytics skills through structured learning paths.",
    date: "2025",
    type: "learning" as const,
    linkedinUrl:
      "https://www.linkedin.com/posts/sk-rasheed-baba-72067a253_ive-been-participating-in-the-infosys-springboard-activity-7383090361918930945--01l",
    tags: ["Infosys Springboard", "Data Analytics", "Learning"],
  },
  {
    id: "forage-accenture",
    title: "Accenture Data Analytics Simulation — Completed",
    excerpt:
      "Finished Accenture North America Data Analytics & Visualization job simulation on Forage — from data prep to stakeholder-ready insights.",
    date: "Sep 2024",
    type: "certification" as const,
    linkedinUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_jaBurRfZ9pdszDRiy_1725805129532_completion_certificate.pdf",
    tags: ["Accenture", "Forage", "Data Visualization"],
  },
];

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#data-engineering", label: "DE Journey" },
  { href: "#education", label: "Education" },
  { href: "#certificates", label: "Certs" },
  { href: "#highlights", label: "LinkedIn" },
  { href: "#contact", label: "Contact" },
];

export const aiDevTools = [
  { name: "Cursor & AI IDEs", category: "Build faster" },
  { name: "GitHub Copilot", category: "Code assist" },
  { name: "Google Vertex AI", category: "Cloud ML" },
  { name: "Streamlit", category: "ML demos" },
  { name: "Hugging Face", category: "Models & NLP" },
  { name: "Kaggle", category: "Practice & datasets" },
  { name: "FAISS", category: "Vector search" },
  { name: "Colab & Jupyter", category: "Experimentation" },
];

/** Tech focus areas — kept for backward compat but no longer rendered with progress bars */
export const techFocusAreas = [
  {
    id: "rag",
    name: "RAG & Vector Search",
    description:
      "Dense embeddings, FAISS IndexFlatIP, MMR reranking & grounded Q&A over enterprise docs.",
    status: "building" as const,
    progress: 0,
  },
  {
    id: "deep-learning",
    name: "Deep Learning & Vision",
    description:
      "CNNs, transfer learning (VGG16/ResNet), YOLOv8 real-time person tracking & MediaPipe pose.",
    status: "building" as const,
    progress: 0,
  },
  {
    id: "mlops",
    name: "ML Pipelines & Dashboards",
    description:
      "XGBoost recall optimization (85.8%), threshold tuning, ROI simulation & Streamlit apps.",
    status: "building" as const,
    progress: 0,
  },
  {
    id: "llm",
    name: "LLMs & Gen AI",
    description:
      "Multi-provider LLM integrations (Gemini, Claude, OpenAI), prompt design, and FastAPI/Streamlit systems.",
    status: "building" as const,
    progress: 0,
  },
  {
    id: "agentic",
    name: "Agentic AI",
    description:
      "Multi-step agents, tool use, Telegram/FastAPI workflows — GDG award-winning project experience.",
    status: "building" as const,
    progress: 0,
  },
  {
    id: "databricks",
    name: "Databricks & Spark",
    description:
      "Lakehouse, PySpark, and MLflow — actively studying for scalable big data ML workflows.",
    status: "learning" as const,
    progress: 0,
  },
];

export function getRoleById(id: CareerRoleId) {
  return careerRoles.find((r) => r.id === id)!;
}

export function getResumeById(id: string, overrides?: { path?: string; label?: string }) {
  const base = resumes.find((r) => r.id === id);
  if (!base) return null;
  return { ...base, ...overrides };
}
