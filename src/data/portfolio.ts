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
  linkedin: "https://www.linkedin.com/in/sk-rasheed-baba-72067a253",
  image: "/profile.png",
};

/** Shown in hero typing animation — tech-forward focus */
export const heroTechLines = [
  "Enterprise RAG · FAISS Vector Search · MMR",
  "Deep Learning · YOLOv8 · Computer Vision",
  "High-Recall ML Pipelines · XGBoost · Streamlit",
  "Always shipping with modern AI dev tools",
];

/** What you're actively leveling up and shipping */
export const techFocusAreas = [
  {
    id: "rag",
    name: "RAG & Vector Search",
    description:
      "Dense embeddings, FAISS IndexFlatIP, MMR reranking & grounded Q&A over enterprise docs.",
    status: "building" as const,
    progress: 92,
    icon: "🔍",
  },
  {
    id: "deep-learning",
    name: "Deep Learning & Vision",
    description:
      "CNNs, transfer learning (VGG16/ResNet), YOLOv8 real-time person tracking & MediaPipe pose.",
    status: "building" as const,
    progress: 88,
    icon: "🧠",
  },
  {
    id: "mlops",
    name: "ML Pipelines & Dashboards",
    description:
      "XGBoost recall optimization (85.8%), threshold tuning, ROI simulation & Streamlit apps.",
    status: "building" as const,
    progress: 85,
    icon: "🚀",
  },
  {
    id: "llm",
    name: "LLMs & Gen AI",
    description:
      "Multi-provider LLM integrations (Gemini, Claude, OpenAI), prompt design, and production FastAPI/Streamlit systems.",
    status: "building" as const,
    progress: 82,
    icon: "✨",
  },
  {
    id: "agentic",
    name: "Agentic AI",
    description:
      "Multi-step agents, tool use, Telegram/FastAPI workflows — GDG award-winning project experience.",
    status: "building" as const,
    progress: 75,
    icon: "🤖",
  },
  {
    id: "databricks",
    name: "Databricks & Spark",
    description:
      "Lakehouse, PySpark, and MLflow — actively studying for scalable big data ML workflows.",
    status: "learning" as const,
    progress: 42,
    icon: "🧱",
  },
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

export const resumes: ResumeOption[] = [
  {
    id: "data-analyst",
    label: "Data Analyst",
    description: "SQL, Power BI, dashboards & business insights",
    path: "/resume-data-analyst.pdf",
    roles: ["data-science", "data-analyst"],
  },
  {
    id: "full",
    label: "Data Science (Full)",
    description: "ML projects, NLP, computer vision & cloud",
    path: "/resume-full.pdf",
    roles: ["data-science", "ai-ml"],
  },
  {
    id: "ml-engineer",
    label: "AI / ML Engineer",
    description: "Deep learning, agents, MLOps & deployment",
    path: "/resume-full.pdf",
    roles: ["ai-ml"],
  },
];

export const careerRoles: CareerRoleConfig[] = [
  {
    id: "data-science",
    label: "Data Science Student",
    shortLabel: "DS Student",
    title: "Data Science Student & Tech Builder",
    tagline:
      "Final-year engineer shipping production AI & ML — enterprise RAG, high-recall XGBoost pipelines, and edge computer vision.",
    bio: "I'm not just studying Data Science (GPA 8.0) — I build and ship real-world systems: dense vector RAG with FAISS, 85%+ recall churn prediction models, and edge-AI vision with YOLOv8 & MediaPipe. I experiment daily with modern AI dev tools and turn learnings into production repos recruiters can demo live.",
    badge: "Tech Builder · RAG · ML Pipelines · Edge Vision",
    statusCard: "Building daily · Production ML & RAG",
    aboutTitle: "Growing from data to intelligence",
    aboutSubtitle:
      "Diploma in EEE → B.E. Data Science — learning the full stack of analytics and ML.",
    projectsTitle: "Production ML, RAG & Analytics Systems",
    projectsSubtitle:
      "Classroom rigor meets real-world engineering — measurable metrics and working code.",
    contactSubtitle:
      "Open to internships and graduate roles in data science & analytics.",
    primaryResumeId: "full",
    stats: [
      { label: "GPA", value: "8.0" },
      { label: "AI Stack", value: "RAG·DL" },
      { label: "ML Recall", value: "85.8%" },
    ],
    featuredProjectSlugs: [
      "rag-ai-chatbot",
      "customer-churn-prediction",
      "safehome-guardian",
      "resume-screening-nlp",
      "zensync",
    ],
    accent: "cyan",
  },
  {
    id: "data-analyst",
    label: "Data Analyst",
    shortLabel: "Analyst",
    title: "Data Analyst",
    tagline:
      "I transform raw business datasets into high-recall ML pipelines, KPI dashboards, and data solutions driving 15–20% efficiency gains.",
    bio: "Data Analyst Intern at Elevate Labs with hands-on Power BI, SQL, and predictive churn modeling with 85.8% recall. I translate business questions into quantifiable KPIs, clean messy datasets, and deliver executive-ready insights.",
    badge: "Elevate Labs Intern · Power BI, SQL & Predictive ML",
    statusCard: "Data Analyst Intern · Elevate Labs",
    aboutTitle: "Analytics that executives act on",
    aboutSubtitle:
      "From data collection to presentation — focused on speed, clarity, and business impact.",
    projectsTitle: "Analytics, BI & Decision Systems",
    projectsSubtitle:
      "Dashboards, SQL deep-dives, and retention ML models from internship and real builds.",
    contactSubtitle:
      "Seeking Data Analyst, BI Analyst, and reporting roles.",
    primaryResumeId: "data-analyst",
    stats: [
      { label: "Efficiency", value: "+20%" },
      { label: "Churn Recall", value: "85.8%" },
      { label: "Reports", value: "15+" },
    ],
    featuredProjectSlugs: [
      "customer-churn-prediction",
      "sales-dashboard",
      "resume-screening-nlp",
      "sql-analysis",
    ],
    accent: "violet",
  },
  {
    id: "ai-ml",
    label: "AI / ML Engineer",
    shortLabel: "AI/ML",
    title: "AI / ML Engineer",
    tagline:
      "Enterprise RAG, edge computer vision, and high-recall ML pipelines — built for low latency, zero hallucinations, and measurable impact.",
    bio: "Hands-on with FAISS vector search, MMR reranking, YOLOv8/MediaPipe edge vision, and FastAPI/Streamlit deployments. Proven GDG award winner building end-to-end systems from model training and threshold tuning to real-time inference.",
    badge: "RAG · YOLOv8 · XGBoost · FastAPI",
    statusCard: "Stack: FAISS → XGBoost → YOLOv8 → Streamlit",
    aboutTitle: "Engineering intelligence at scale",
    aboutSubtitle:
      "From vector databases & computer vision to serverless agents — deploying models recruiters can demo live.",
    projectsTitle: "Deployed ML, RAG & Edge Vision Systems",
    projectsSubtitle:
      "Dense vector search, XGBoost recall tuning, YOLOv8 pose detection, and agentic workflows.",
    contactSubtitle:
      "Open to ML Engineer, AI Engineer, and MLOps internships & roles.",
    primaryResumeId: "ml-engineer",
    stats: [
      { label: "ML Accuracy", value: "96%+" },
      { label: "Vector Search", value: "<50ms" },
      { label: "Vision", value: "YOLO+Pose" },
    ],
    featuredProjectSlugs: [
      "rag-ai-chatbot",
      "safehome-guardian",
      "customer-churn-prediction",
      "resume-screening-nlp",
      "zensync",
    ],
    accent: "amber",
  },
];

export const careerJourney = [
  {
    year: "2021",
    title: "Diploma · EEE",
    detail: "Mother Teresa Institute — foundation in engineering",
  },
  {
    year: "2023",
    title: "B.E. Data Science",
    detail: "Sri Indu Institute — specialization begins",
  },
  {
    year: "2025",
    title: "Data Analyst Intern",
    detail: "Elevate Labs — real business analytics & dashboards",
  },
  {
    year: "Now",
    title: "Enterprise RAG & High-Recall ML Systems",
    detail: "FAISS dense vector search, XGBoost 85.8% recall pipelines & YOLOv8 edge vision",
  },
  {
    year: "Next",
    title: "Databricks · Lakehouse · Distributed ML",
    detail: "Lakehouse architecture, PySpark pipelines & scalable cloud ML serving",
  },
];

export const education = [
  {
    school: "Sri Indu Institute of Engineering and Technology",
    degree: "B.E. Data Science",
    gpa: "8.00",
    location: "Hyderabad, India",
    period: "Jun 2023 – Aug 2026",
  },
  {
    school: "Mother Teresa Institute of Science and Technology",
    degree: "Diploma, Electrical & Electronics Engineering",
    gpa: "8.70",
    location: "Sathupally, India",
    period: "Jun 2021 – Aug 2023",
  },
];

export const experience = [
  {
    role: "Data Analyst Intern",
    company: "Elevate Labs",
    period: "Apr 2025 – Present",
    highlights: [
      "Cut data collection and reporting time by 20% through streamlined procedures.",
      "Drove 15% productivity gains with process improvements and automation.",
      "Building dashboards and insights for mental-fitness products used at scale.",
      "Partnered with 3+ cross-functional teams on requirements and project scope.",
      "Delivered 15+ stakeholder reports with actionable recommendations.",
    ],
  },
  {
    role: "Intern",
    company: "Edunet Foundation (Microsoft · SAP · AICTE)",
    period: "Jan 2025 – Feb 2025",
    highlights: [
      "Completed virtual internship with Edunet in partnership with Microsoft, SAP, and AICTE.",
      "Worked on real-world technology projects with industry mentors.",
      "Strengthened collaboration and program-based learning skills.",
    ],
  },
];

export const skillGroups = [
  { label: "Languages", skills: ["Python", "SQL", "HTML", "CSS", "Bootstrap"] },
  {
    label: "Data & ML",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "TensorFlow",
      "Deep Learning",
      "NLTK",
      "Matplotlib",
    ],
  },
  {
    label: "AI & Modern stack",
    skills: [
      "Enterprise RAG",
      "FAISS",
      "SentenceTransformers",
      "LLMs",
      "Prompt Engineering",
      "MediaPipe",
      "YOLOv8",
      "Computer Vision",
      "Agentic AI",
    ],
  },
  {
    label: "Learning next",
    skills: [
      "Databricks",
      "Apache Spark",
      "MLflow",
      "Vector DBs",
      "LangChain / LlamaIndex",
      "MLOps CI/CD",
    ],
  },
  {
    label: "Tools & Viz",
    skills: [
      "Power BI",
      "Streamlit",
      "FastAPI",
      "Flask",
      "Tableau",
      "Excel",
      "MySQL",
      "SQLite",
    ],
  },
  {
    label: "Cloud & Platforms",
    skills: [
      "Google Cloud",
      "Vertex AI",
      "AWS",
      "Azure",
      "Jupyter",
      "GitHub",
      "Kaggle",
    ],
  },
  {
    label: "Concepts",
    skills: [
      "Vector Embeddings",
      "Threshold Optimization",
      "ETL Pipelines",
      "Data Cleaning",
      "KPI Tracking",
      "Dashboard Development",
      "Model Deployment",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "rag-ai-chatbot",
    title: "Enterprise AI Chatbot with RAG",
    description:
      "Production RAG conversational system using FAISS dense vector indexing (IndexFlatIP), HuggingFace SentenceTransformers (384-d), and MMR diversity retrieval with 0% hallucinations and cited evidence.",
    tech: ["Python", "FAISS", "SentenceTransformers", "RAG", "Streamlit", "Gemini API"],
    metrics: "Sub-50ms search · 0% hallucination",
    github: "https://github.com/RASHEEDSHAIK25",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction Pipeline",
    description:
      "End-to-end ML pipeline with domain feature engineering, class-balanced XGBoost tuned for 85.8% recall (0.35 threshold), and an interactive Streamlit stakeholder dashboard with what-if simulations.",
    tech: ["Python", "XGBoost", "Scikit-learn", "Streamlit", "Pandas"],
    metrics: "85.8% recall · 0.841 AUC",
    github: "https://github.com/RASHEEDSHAIK25/Chrun-Consumer-Prediction",
    featured: true,
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    slug: "safehome-guardian",
    title: "SafeHome Guardian — Edge AI Vision",
    description:
      "Edge-AI continuous monitoring system fusing YOLOv8 person detection, MediaPipe 33-landmark pose kinematics, multi-frame immobility confirmation, and FastAPI SSE streaming dashboard.",
    tech: ["Python", "YOLOv8", "MediaPipe", "Computer Vision", "FastAPI"],
    metrics: "Real-time Edge AI · Multi-frame verification",
    github: "https://github.com/RASHEEDSHAIK25/EdgeAI-for-Indian-Smart-Cities",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "resume-screening-nlp",
    title: "NLP Resume Screening & Candidate Ranker",
    description:
      "Multi-format resume parser (PDF/DOCX) paired with TF-IDF cosine similarity and a 50+ technical skill taxonomy gap analyzer. Flask dashboard reducing initial manual screening time by ~60%.",
    tech: ["Python", "NLP", "TF-IDF", "Scikit-learn", "Flask", "PyPDF"],
    metrics: "60% time saved · 50+ skill taxonomy",
    github: "https://github.com/RASHEEDSHAIK25/Resume-screening-and-Ranking-System",
    featured: true,
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    slug: "zensync",
    title: "ZenSync — Facial Expression AI",
    description:
      "Full-stack Flask app with MediaPipe & TensorFlow for real-time emotion detection across 7 classes. Sub-500ms latency with OpenCV pipeline.",
    tech: ["Python", "Flask", "TensorFlow", "OpenCV", "MediaPipe"],
    metrics: "80%+ accuracy",
    github: "https://github.com/RASHEEDSHAIK25/Zen-Sync",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "sms-spam",
    title: "SMS Spam Classifier",
    description:
      "NLTK preprocessing + TF-IDF on 5,572 UCI messages. Logistic Regression at 96.59% accuracy with production Streamlit deployment.",
    tech: ["Python", "NLTK", "Scikit-learn", "Streamlit"],
    metrics: "96.59% accuracy",
    github: "https://github.com/RASHEEDSHAIK25/spam-classifier",
    featured: true,
    roles: ["data-science", "data-analyst", "ai-ml"],
  },
  {
    slug: "breast-ultrasound",
    title: "Breast Ultrasound Classification",
    description:
      "Transfer learning with VGG16 & ResNet50 on BUSI dataset. Grad-CAM interpretability and interactive Streamlit model comparison.",
    tech: ["TensorFlow", "CNN", "Grad-CAM", "Streamlit"],
    metrics: "3-class CNN",
    github: "https://github.com/RASHEEDSHAIK25/Mammogram_Abnormal-detection-System",
    featured: true,
    roles: ["data-science", "ai-ml"],
  },
  {
    slug: "ai-sales-agent",
    title: "AI Sales Automation Agent",
    description:
      "Telegram bot → FastAPI webhook → LLM product suggestions → SQLite storage. End-to-end agentic sales workflow.",
    tech: ["FastAPI", "LLM", "SQLite", "Telegram"],
    metrics: "Agentic pipeline",
    github: "https://github.com/RASHEEDSHAIK25/AI-Sales-Automation-Agent",
    featured: false,
    roles: ["ai-ml"],
  },
  {
    slug: "sales-dashboard",
    title: "Sales Insights Dashboard",
    description:
      "Power BI dashboard for revenue, profit, and trends with slicers, drill-downs, and business-ready insights.",
    tech: ["Power BI", "DAX", "Data Modeling"],
    metrics: "Interactive BI",
    github: "https://github.com/RASHEEDSHAIK25",
    featured: false,
    roles: ["data-science", "data-analyst"],
  },
  {
    slug: "sql-analysis",
    title: "SQL Data Analysis",
    description:
      "Large-dataset analysis with joins, GROUP BY, aggregations, and trend reports for decision support.",
    tech: ["SQL", "MySQL", "Reporting"],
    metrics: "Business insights",
    github: "https://github.com/RASHEEDSHAIK25",
    featured: false,
    roles: ["data-science", "data-analyst"],
  },
  {
    slug: "health-chatbot",
    title: "AI Health Chatbot",
    description:
      "AI-powered health assistant for guided wellness conversations and support.",
    tech: ["Python", "LLM"],
    metrics: "Health AI",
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
      "Recognized for agentic apps on Google Cloud: serverless, cloud databases, and open-source integrations.",
    verifyUrl: profile.linkedin,
  },
  {
    id: "gen-ai-hackathon",
    name: "Gen AI Exchange Hackathon 2025",
    issuer: "Google Cloud & Hack2Skill",
    date: "2025",
    category: "hackathon" as const,
    detail:
      "Participated under the theme “Generative AI for Youth Mental Wellness” — building with GCP & GenAI.",
    verifyUrl:
      "https://www.linkedin.com/posts/sk-rasheed-baba-72067a253_honoured-to-have-participated-in-thegen-activity-7419798066637090816-e2XU",
  },
  {
    id: "hackhazards-25",
    name: "HACKHAZARDS '25",
    issuer: "Namespace Comm",
    date: "Mar 2025",
    category: "hackathon" as const,
    detail: "Hackathon participation certificate — innovation & build sprint.",
    verifyUrl:
      "https://certificate.givemycertificate.com/c/0d7e2a65-dc67-4f92-8d22-c8fd45828918",
  },
  {
    id: "infosys-analytics",
    name: "Data Analytics",
    issuer: "Infosys Springboard",
    date: "Jun 2025",
    category: "analytics" as const,
    detail: "ETL, data ecosystem, gathering, identification, and cleaning for analysis.",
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
    id: "gcp-skillboost-jul-2",
    name: "Google Cloud Skills Boost — Core Badge",
    issuer: "Google",
    date: "Jul 2025",
    category: "cloud" as const,
    detail: "Cloud fundamentals and practical labs completed on Skills Boost.",
    verifyUrl:
      "https://cloudskillsboost.google/public_profiles/e8f63c73-07de-47cb-93a6-c15f5905dc0a/badges/16916021",
  },
  {
    id: "gcp-skillboost-sep",
    name: "Google Cloud Skills Boost",
    issuer: "Google",
    date: "Sep 2024",
    category: "cloud" as const,
    detail: "Early cloud learning path — badges and guided quests on GCP.",
    verifyUrl:
      "https://cloudskillsboost.google/public_profiles/e8f63c73-07de-47cb-93a6-c15f5905dc0a/badges/11711900",
  },
  {
    id: "accenture-forage",
    name: "Data Analytics & Visualization Job Simulation",
    issuer: "Accenture North America · Forage",
    date: "Sep 2024",
    category: "simulation" as const,
    detail:
      "Virtual experience: data cleaning, modeling, and visualization for business decisions.",
    verifyUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_jaBurRfZ9pdszDRiy_1725805129532_completion_certificate.pdf",
  },
  {
    id: "tata-forage",
    name: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Group · Forage",
    date: "Sep 2024",
    category: "simulation" as const,
    detail:
      "Job simulation on storytelling with data and executive-ready visual insights.",
    verifyUrl:
      "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Tata/MyXvBcppsW2FkNYCX_Tata%20Group_jaBurRfZ9pdszDRiy_1725782423734_completion_certificate.pdf",
  },
  {
    id: "aws-azure-udemy",
    name: "Cloud Computing — AWS & Azure",
    issuer: "Udemy",
    date: "Ongoing",
    category: "cloud" as const,
    detail:
      "Cloud services integration, infrastructure automation, and AWS security practices.",
  },
];

export const linkedInHighlights: LinkedInHighlight[] = [
  {
    id: "enterprise-rag-launch",
    title: "Shipped: Enterprise AI Chatbot with Dense RAG & FAISS",
    excerpt:
      "Built an end-to-end RAG architecture using FAISS dense vector indexing (IndexFlatIP), 384-d sentence embeddings, and MMR diversity reranking. Delivers sub-50ms search with 0% hallucinations over enterprise technical handbooks.",
    date: "Oct 2026",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["RAG", "FAISS", "GenAI", "SentenceTransformers", "Streamlit", "Python"],
  },
  {
    id: "churn-prediction-launch",
    title: "High-Recall ML in Production: Customer Churn Pipeline",
    excerpt:
      "In subscription businesses, missed churners cost $1,200+ in CLV. Engineered an end-to-end XGBoost pipeline with domain feature engineering, tuning decision thresholds to 0.35 to catch 85.8% of churners with an interactive Streamlit stakeholder dashboard.",
    date: "Oct 2026",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["MachineLearning", "XGBoost", "DataAnalytics", "Streamlit", "BusinessImpact"],
  },
  {
    id: "resume-ranker-launch",
    title: "NLP Resume Screening & Candidate Ranking System",
    excerpt:
      "Engineered an automated talent screening pipeline parsing PDF/DOCX resumes and scoring candidates against job descriptions via TF-IDF cosine similarity and a 50+ competency taxonomy, reducing manual screening time by ~60%.",
    date: "Oct 2026",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["NLP", "ResumeParsing", "ScikitLearn", "Flask", "TalentTech"],
  },
  {
    id: "safehome-guardian-vision",
    title: "SafeHome Guardian: Edge-AI Fall Detection & Monitoring",
    excerpt:
      "Developed an Edge-AI continuous monitoring system combining YOLOv8 person detection with MediaPipe 33-landmark kinematic pose analysis and multi-frame immobility verification to detect falls instantly while preserving resident privacy.",
    date: "Oct 2026",
    type: "project" as const,
    linkedinUrl: profile.linkedin,
    tags: ["ComputerVision", "YOLOv8", "MediaPipe", "EdgeAI", "FastAPI"],
  },
  {
    id: "elevate-labs-join",
    title: "Joined Elevate Labs as Data Analyst Intern",
    excerpt:
      "Excited to join Elevate Labs — diving into real-world datasets, building dashboards, and contributing to data-driven mental fitness products. Grateful for the opportunity to learn from industry experts!",
    date: "Apr 2025",
    type: "internship" as const,
    linkedinUrl: profile.linkedin,
    tags: ["Data Analytics", "Elevate Labs", "Dashboards", "Internship"],
  },
  {
    id: "gen-ai-exchange",
    title: "Gen AI Exchange Hackathon 2025",
    excerpt:
      "Honoured to participate in the Gen AI Exchange Hackathon by Google Cloud and Hack2Skill — theme: “Generative AI for Youth Mental Wellness.” Building with GCP and GenAI for real-world impact.",
    date: "2025",
    type: "hackathon" as const,
    linkedinUrl:
      "https://www.linkedin.com/posts/sk-rasheed-baba-72067a253_honoured-to-have-participated-in-thegen-activity-7419798066637090816-e2XU",
    tags: ["Google Cloud", "Gen AI", "Hackathon", "Hack2Skill"],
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
    id: "edunet-complete",
    title: "Completed Edunet Internship (Microsoft · SAP · AICTE)",
    excerpt:
      "Successfully completed my internship at Edunet Foundation in partnership with Microsoft, SAP, and AICTE — real-world projects, mentorship, and hands-on technology experience.",
    date: "Feb 2025",
    type: "internship" as const,
    linkedinUrl: profile.linkedin,
    tags: ["Microsoft", "SAP", "AICTE", "Edunet"],
  },
  {
    id: "infosys-springboard",
    title: "Infosys Springboard Virtual Internship 6.0",
    excerpt:
      "Participating in Infosys Springboard Virtual Internship 6.0 — deepening data analytics skills through structured learning paths (shared journey on LinkedIn).",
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
  { href: "#journey", label: "Journey" },
  { href: "#about", label: "About" },
  { href: "#tech-stack", label: "Tech" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Certs" },
  { href: "#highlights", label: "LinkedIn" },
  { href: "#contact", label: "Contact" },
];

export function getRoleById(id: CareerRoleId) {
  return careerRoles.find((r) => r.id === id)!;
}

export function getResumeById(id: string, overrides?: { path?: string; label?: string }) {
  const base = resumes.find((r) => r.id === id);
  if (!base) return null;
  return { ...base, ...overrides };
}
