export type ProjectCategory = 'all' | 'flagship' | 'vision' | 'rag' | 'ml';

export type DemoType =
  | 'trustshield-ai'
  | 'codemate-ai'
  | 'fraud-detection'
  | 'lung-cancer-cnn'
  | 'spam-classifier';

export interface ProjectItem {
  id: DemoType;
  number: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  featured: boolean;
  techStack: string[];
  summary: string;
  highlights: string[];
  metricLabel?: string;
  githubUrl: string;
  githubLabel: string;
  demoSlug: string;
  demoCtaLabel: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  focus: string;
  levelLabel: string;
  proficiency: number;
  tools: string[];
  appliedIn: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const PROFILE = {
  name: 'Shri Muthu Shalini S',
  shortName: 'Shalini S',
  role: 'Computer Science Engineering Graduate',
  headline: 'AI, Machine Learning & Full Stack Developer',
  location: 'Tamil Nadu, India',
  phone: '+91 8248141212',
  email: 'saravananshalini980@gmail.com',
  resumePdfUrl: `${import.meta.env.BASE_URL}assets/aistudio/Shalini_Gen_AI_-_Resume_7022fcb1.pdf`,
  objective:
    'Motivated Computer Science and Engineering graduate with a strong foundation in Python programming, machine learning, deep learning, and software development. Experienced in building AI-powered applications including real-time vehicle theft detection and an LLM coding assistant powered by Retrieval-Augmented Generation (RAG), alongside cross-platform full-stack interfaces.',
  socialProfiles: [
    {
      platform: 'GitHub',
      handle: 'Shalini8597',
      displayUrl: 'github.com/Shalini8597',
      url: 'https://github.com/Shalini8597',
      note: 'Source repositories, ML notebooks, and flagship AI projects',
    },
    {
      platform: 'LinkedIn',
      handle: 'shalini0806',
      displayUrl: 'linkedin.com/in/shalini0806',
      url: 'https://www.linkedin.com/in/shalini0806',
      note: 'Professional profile, internship history, and certifications',
    },
  ],
  highlights: [
    {label: 'B.E. Computer Science', value: '8.1 / 10 CGPA', detail: 'PSR College of Engineering, 2022–2026'},
    {label: 'Flagship & ML Systems', value: '5+ Deployed Models', detail: 'Computer Vision, RAG/LLM, Classification'},
    {label: 'Model Benchmarks', value: '97% CNN · 92% F1', detail: 'Medical Imaging & Fraud Detection'},
    {label: 'Industry Experience', value: 'Zenshin Technologies', detail: 'Full Stack Developer Intern · Mar 2026'},
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'trustshield-ai',
    number: '01',
    title: 'AI-Based Vehicle Theft Detection with Email Alert System',
    shortTitle: 'TrustShield AI',
    categoryLabel: 'Flagship · Computer Vision & IoT',
    categories: ['flagship', 'vision'],
    featured: true,
    techStack: ['Python', 'OpenCV', 'CNN', 'SMTP', 'Raspberry Pi', 'Live Camera'],
    summary:
      'An edge-ready vehicle security system combining Convolutional Neural Networks and OpenCV live camera monitoring on Raspberry Pi to identify unfamiliar individuals and dispatch instant SMTP visual alerts.',
    highlights: [
      'Detects unfamiliar individuals in real time through live camera video streams and captures high-resolution evidence frames on detection.',
      'Automates email notifications via SMTP with attached frame captures to alert vehicle owners immediately.',
      'Engineered for continuous low-latency monitoring on edge hardware using Python and OpenCV.',
    ],
    metricLabel: 'Real-Time Edge Vision · SMTP Alerts',
    githubUrl: 'https://github.com/Shalini8597/Trustshield-Ai',
    githubLabel: 'github.com/Shalini8597/Trustshield-Ai',
    demoSlug: 'demo/trustshield-ai',
    demoCtaLabel: 'Launch Vision Simulator',
  },
  {
    id: 'codemate-ai',
    number: '02',
    title: 'AI-Based Coding Assistant Using RAG and LLM',
    shortTitle: 'CodeMate AI',
    categoryLabel: 'Flagship · Generative AI & RAG',
    categories: ['flagship', 'rag'],
    featured: true,
    techStack: ['Python', 'Generative AI', 'Large Language Models', 'RAG', 'Document Retrieval'],
    summary:
      'A context-aware developer assistant powered by Retrieval-Augmented Generation (RAG) and Large Language Models that indexes technical documents to explain code, debug issues, and answer programming questions accurately.',
    highlights: [
      'Retrieves relevant code and documentation chunks using RAG pipelines to ground LLM responses in project context.',
      'Supports code explanation, targeted debugging assistance, and architectural Q&A across Python codebases.',
      'Reduces hallucinated answers by citing retrieved source context before generating synthesis.',
    ],
    metricLabel: 'Context-Grounded RAG Pipeline',
    githubUrl: 'https://github.com/Jeevan073/CodeMate--Ai',
    githubLabel: 'github.com/Jeevan073/CodeMate--Ai',
    demoSlug: 'demo/codemate-ai',
    demoCtaLabel: 'Open RAG Sandbox',
  },
  {
    id: 'lung-cancer-cnn',
    number: '03',
    title: 'Lung Cancer Prediction',
    shortTitle: 'Lung Cancer CNN Classifier',
    categoryLabel: 'Deep Learning · Medical Imaging',
    categories: ['vision', 'ml'],
    featured: false,
    techStack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Medical Imaging'],
    summary:
      'Convolutional Neural Network image classifier trained with TensorFlow and Keras on medical imaging scans to assist early pulmonary abnormality screening with 97% classification accuracy.',
    highlights: [
      'Extracts spatial features from thoracic imaging slices using multi-layer CNN convolution and pooling blocks.',
      'Achieved 97% validation accuracy across normal, benign, and malignant diagnostic categories.',
    ],
    metricLabel: '97% Classification Accuracy',
    githubUrl: 'https://github.com/Shalini8597',
    githubLabel: 'github.com/Shalini8597',
    demoSlug: 'demo/lung-cancer-cnn',
    demoCtaLabel: 'Run Scan Classifier',
  },
  {
    id: 'fraud-detection',
    number: '04',
    title: 'Credit Card Fraud Detection',
    shortTitle: 'Fraud Risk Engine',
    categoryLabel: 'Machine Learning · Imbalanced Data',
    categories: ['ml'],
    featured: false,
    techStack: ['Python', 'Random Forest', 'Scikit-learn', 'Class Imbalance Handling'],
    summary:
      'Supervised fraud scoring pipeline leveraging Random Forest with class-imbalance handling and precision-recall optimization, achieving a 92% F1 benchmark on skewed financial transaction records.',
    highlights: [
      'Addresses severe minority-class imbalance so rare fraudulent transactions are surfaced without excessive false alarms.',
      'Evaluated rigorously on Precision, Recall, and F1-Score (92%) rather than misleading raw accuracy.',
    ],
    metricLabel: '92% F1-Score Benchmark',
    githubUrl: 'https://github.com/Shalini8597',
    githubLabel: 'github.com/Shalini8597',
    demoSlug: 'demo/fraud-detection',
    demoCtaLabel: 'Test Risk Scorer',
  },
  {
    id: 'spam-classifier',
    number: '05',
    title: 'Spam Email Detection & Predictive ML Suite',
    shortTitle: 'NLP Spam & Predictive Suite',
    categoryLabel: 'NLP & Predictive Analytics',
    categories: ['rag', 'ml'],
    featured: false,
    techStack: ['Python', 'Naive Bayes', 'SVM', 'Scikit-learn', 'NLP'],
    summary:
      'Text classification engine built with Naive Bayes and Support Vector Machines for spam filtering, accompanied by end-to-end ML models for loan approval, house pricing, employee attrition, movie recommendations, and economic analysis.',
    highlights: [
      'Compares probabilistic Naive Bayes and margin-based SVM classifiers on tokenized email corpora.',
      'Includes companion ML notebooks for credit/loan approval, real estate valuation, churn, and recommender systems.',
    ],
    metricLabel: 'Naive Bayes & SVM Classifiers',
    githubUrl: 'https://github.com/Shalini8597',
    githubLabel: 'github.com/Shalini8597',
    demoSlug: 'demo/spam-classifier',
    demoCtaLabel: 'Try Text Classifier',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    id: 'python',
    name: 'Python Programming',
    focus: 'Core algorithmic engineering, scripting, data pipelines, and automation',
    levelLabel: 'Primary Language',
    proficiency: 92,
    tools: ['Python 3', 'NumPy', 'Pandas', 'Scikit-learn', 'SMTP Automation'],
    appliedIn: 'All 5 AI/ML systems and Raspberry Pi edge workflows',
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    focus: 'Supervised classification, class-imbalance handling, and model evaluation',
    levelLabel: 'Strong Foundation',
    proficiency: 88,
    tools: ['Random Forest', 'SVM', 'Naive Bayes', 'Precision / Recall / F1', 'Feature Engineering'],
    appliedIn: 'Credit Card Fraud Detection (92% F1) & Predictive ML Suite',
  },
  {
    id: 'dl-rag-llm',
    name: 'Deep Learning / RAG / LLM',
    focus: 'Neural architectures, Generative AI workflows, and context retrieval',
    levelLabel: 'Specialized Focus',
    proficiency: 86,
    tools: ['TensorFlow', 'Keras', 'CNN', 'RAG Pipelines', 'Large Language Models'],
    appliedIn: 'CodeMate AI Coding Assistant & Lung Cancer CNN (97%)',
  },
  {
    id: 'cv-opencv',
    name: 'OpenCV & Computer Vision',
    focus: 'Real-time video frame capture, object/person detection, and edge vision',
    levelLabel: 'Applied Vision',
    proficiency: 84,
    tools: ['OpenCV', 'Live Video Streams', 'Image Preprocessing', 'Raspberry Pi Camera'],
    appliedIn: 'TrustShield AI Vehicle Theft Detection System',
  },
  {
    id: 'fullstack',
    name: 'Full Stack & Mobile Development',
    focus: 'Responsive web interfaces and cross-platform mobile engineering',
    levelLabel: 'Internship Proven',
    proficiency: 82,
    tools: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'Responsive UI Testing'],
    appliedIn: 'Zenshin Technologies Full Stack Developer Internship',
  },
  {
    id: 'tooling',
    name: 'Git & Developer Tooling',
    focus: 'Version control, collaborative repositories, and modern IDE workflows',
    levelLabel: 'Daily Workflow',
    proficiency: 88,
    tools: ['Git', 'GitHub', 'VS Code', 'C & Java Foundations'],
    appliedIn: 'Collaborative engineering across personal and team repositories',
  },
];

export const EXPERIENCE = {
  role: 'Full Stack Developer Intern',
  company: 'Zenshin Technologies',
  location: 'Madurai',
  period: 'March 2026',
  responsibilities: [
    'Contributed to developing responsive and user-friendly application interfaces across client-facing views.',
    'Worked with cross-platform and mobile development technologies, including React Native, Flutter, Kotlin, and Swift.',
    'Supported UI improvements through systematic testing and interactive feature development.',
  ],
};

export const EDUCATION = {
  degree: 'B.E. Computer Science & Engineering',
  institution: 'PSR College of Engineering, Sivakasi',
  period: '2022 – 2026',
  cgpa: '8.1 / 10',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Gen AI Course',
    issuer: 'TechPanda Institute in Chennai',
    date: 'July 2026',
  },
  {
    title: 'Java Webinar',
    issuer: 'Le Success Technical Learning Center',
    date: 'May 2025',
  },
  {
    title: 'ACM Industry Certification',
    issuer: 'Kalasalingam University',
    date: 'March 2025',
  },
  {
    title: 'Learnathon',
    issuer: 'GUVI, Naan Mudhalvan & Anna University',
    date: 'February 2024',
  },
  {
    title: 'C and Java Course',
    issuer: 'iTech',
    date: 'November 2022',
  },
];
