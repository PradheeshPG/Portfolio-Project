import {
  BarChart3,
  BookOpen,
  Boxes,
  Brain,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers,
  Network,
  School,
  Terminal,
  TrendingUp,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export const profile = {
  name: 'Siddarth V',
  firstName: 'Siddarth',
  roles: ['a Data Analyst', 'a Machine Learning Engineer', 'an AI & DS Graduate', 'a Data Storyteller'],
  headline:
    'B.Tech graduate in AI & Data Science who turns raw, messy datasets into insights that drive business decisions — with Python, SQL, Power BI, and machine learning in hand.',
  email: 'siddarthsiddu052@gmail.com',
  phone: '+91 81109 07906',
  phoneHref: '+918110907906',
  location: 'Coimbatore, Tamil Nadu, India',
  github: 'https://github.com/SiddarthVimalraj',
  githubHandle: 'SiddarthVimalraj',
  linkedinName: 'Siddarth Vimalraj',
  // TODO: confirm the exact LinkedIn slug — resume lists the profile as "Siddarth Vimalraj"
  linkedin: 'https://www.linkedin.com/in/siddarth-vimalraj',
  resumeUrl: '/Siddarth_Resume.pdf',
}

export const aboutParagraphs = [
  "I'm Siddarth — a B.Tech graduate in Artificial Intelligence and Data Science from United Institute of Technology, Coimbatore, with one obsession: finding the story buried inside messy data and turning it into decisions a business can act on.",
  'As a Machine Learning Engineer Intern at Shiash Info Solutions, I built and deployed sales-forecasting models that sharpened inventory planning and business decision-making. Earlier, at Afame Technologies, I solved three end-to-end data problems as a Data Analyst Intern. My research on stroke identification with Vision Transformers was published in IJARESM in April 2025.',
  'My toolkit runs from Python, SQL, and Excel to Power BI dashboards and deep-learning models — backed by the statistical thinking to know which weapon the problem actually needs.',
]

export const quickFacts = [
  { label: 'Location', value: 'Coimbatore, India' },
  { label: 'Email', value: profile.email },
  { label: 'Degree', value: 'B.Tech AI & DS · CGPA 7.80' },
  { label: 'Focus', value: 'Data Analytics · ML · DL' },
]

export const stats = [
  { value: 2, suffix: '', label: 'Internships Completed' },
  { value: 3, suffix: '', label: 'Projects Engineered' },
  { value: 4, suffix: '', label: 'Certifications Earned' },
  { value: 1, suffix: '', label: 'Journal Publication' },
]

export interface Job {
  company: string
  monogram: string
  role: string
  period: string
  location: string
  bullets: string[]
  tags: string[]
}

export const experience: Job[] = [
  {
    company: 'Shiash Info Solutions',
    monogram: 'SI',
    role: 'Machine Learning Engineer Intern',
    period: 'Nov 2024 — Jan 2025',
    location: 'Chennai, Tamil Nadu',
    bullets: [
      'Developed and deployed machine learning models for sales forecasting, improving business decision-making and inventory planning.',
      'Strengthened Python, machine learning, and DSA fundamentals, applying them to build scalable, efficient AI solutions.',
      'Gained hands-on, end-to-end experience across AI model development, preprocessing, and deployment.',
    ],
    tags: ['Python', 'Machine Learning', 'Sales Forecasting', 'DSA', 'Deployment'],
  },
  {
    company: 'Afame Technologies',
    monogram: 'AT',
    role: 'Data Analyst Intern',
    period: 'Aug 2024',
    location: 'Remote',
    bullets: [
      'Delivered three end-to-end, data-driven problem statements, applying machine learning, data analysis, and Python to derive actionable insights.',
      'Built models for data visualization and trend prediction with Pandas, NumPy, and Matplotlib.',
    ],
    tags: ['Python', 'Data Analysis', 'Pandas', 'NumPy', 'Matplotlib'],
  },
]

export interface Project {
  id: string
  featured?: boolean
  title: string
  subtitle: string
  description: string
  bullets: string[]
  tech: string[]
  icon: LucideIcon
  github: string
  note?: string
}

export const projects: Project[] = [
  {
    id: 'stroke-vit',
    featured: true,
    title: 'Stroke Identification with ViT',
    subtitle: 'Deep-learning medical diagnostics',
    description:
      'A diagnostic model that identifies strokes directly from CT scan images using a Vision Transformer — research that went on to be published in a peer-reviewed journal.',
    bullets: [
      'Developed a machine learning diagnostic model for stroke identification on the Vision Transformer (ViT) architecture.',
      'Used ViT for efficient feature extraction and classification straight from CT scan images.',
      'Lifted performance with image augmentation, hyperparameter tuning, and transformer optimization.',
    ],
    tech: ['Python', 'Vision Transformer', 'TensorFlow'],
    icon: Brain,
    github: profile.github,
    note: 'Published in IJARESM · Apr 2025',
  },
  {
    id: 'traffic-analysis',
    title: 'Website Traffic Analysis',
    subtitle: 'Behavioral analytics pipeline',
    description:
      'A full analytics pass over website traffic — from raw Google Analytics exports to clear, decision-ready visualizations of how users actually behave.',
    bullets: [
      'Uncovered patterns in user behavior, session duration, and traffic sources from real traffic data.',
      'Cleaned, processed, and visualized large-scale traffic data with Python and Google Analytics exports.',
      'Delivered actionable, data-driven insights to optimize marketing strategy and lift user engagement.',
    ],
    tech: ['Python', 'Google Analytics', 'Pandas', 'Matplotlib', 'Seaborn'],
    icon: BarChart3,
    github: profile.github,
  },
  {
    id: 'sales-forecast',
    title: 'Sales Forecasting with ML',
    subtitle: 'Predictive modeling on real sales data',
    description:
      'A forecasting engine that reads seasonal patterns in historical sales and projects them forward — tuned until the error metrics earned their keep.',
    bullets: [
      'Analyzed historical sales data to surface patterns and seasonal trends for accurate future forecasting.',
      'Applied data preprocessing, feature engineering, and model selection to sharpen prediction performance.',
      'Evaluated and fine-tuned models with MAE and RMSE to harden forecasting accuracy and reliability.',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    icon: TrendingUp,
    github: profile.github,
  },
]

export interface SkillGroup {
  title: string
  icon: LucideIcon
  accent: 'gold' | 'flame'
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming & Querying',
    icon: Code2,
    accent: 'gold',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    title: 'Data Analytics & BI',
    icon: BarChart3,
    accent: 'gold',
    skills: [
      { name: 'Data Analysis', level: 88 },
      { name: 'Excel', level: 85 },
      { name: 'Power BI', level: 84 },
      { name: 'Data Visualization', level: 86 },
    ],
  },
  {
    title: 'Machine Learning',
    icon: BrainCircuit,
    accent: 'gold',
    skills: [
      { name: 'Machine Learning', level: 86 },
      { name: 'Scikit-learn', level: 84 },
      { name: 'Feature Engineering', level: 82 },
      { name: 'Model Evaluation (MAE / RMSE)', level: 84 },
    ],
  },
  {
    title: 'Deep Learning',
    icon: Layers,
    accent: 'flame',
    skills: [
      { name: 'Vision Transformers (ViT)', level: 84 },
      { name: 'Deep Learning', level: 82 },
      { name: 'TensorFlow', level: 80 },
      { name: 'Image Augmentation', level: 78 },
    ],
  },
  {
    title: 'Data Libraries',
    icon: Boxes,
    accent: 'gold',
    skills: [
      { name: 'Pandas', level: 90 },
      { name: 'NumPy', level: 86 },
      { name: 'Matplotlib', level: 85 },
      { name: 'Seaborn', level: 82 },
      { name: 'Google Analytics', level: 78 },
    ],
  },
  {
    title: 'Engineering Foundations',
    icon: Wrench,
    accent: 'gold',
    skills: [
      { name: 'Data Structures & Algorithms', level: 80 },
      { name: 'DevOps (GUVI)', level: 72 },
      { name: 'Networking (Cisco)', level: 70 },
    ],
  },
]

export interface EducationEntry {
  institution: string
  degree: string
  score: string
  period: string
  location: string
  icon: LucideIcon
}

export const education: EducationEntry[] = [
  {
    institution: 'United Institute of Technology',
    degree: 'B.Tech — Artificial Intelligence & Data Science',
    score: 'CGPA 7.80',
    period: 'Nov 2021 — May 2025',
    location: 'Coimbatore, Tamil Nadu',
    icon: GraduationCap,
  },
  {
    institution: 'ASD Matriculation Higher Secondary School',
    degree: 'Higher Secondary Certificate (HSC)',
    score: '84%',
    period: '2020 — 2021',
    location: 'The Nilgiris, Tamil Nadu',
    icon: School,
  },
  {
    institution: 'ASD Matriculation Higher Secondary School',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    score: '80.6%',
    period: '2018 — 2019',
    location: 'The Nilgiris, Tamil Nadu',
    icon: BookOpen,
  },
]

export const publications = [
  {
    type: 'Journal',
    title: 'Stroke Identification: A Machine Learning Based Diagnostic Model Using ViT',
    detail:
      'Published in the International Journal of All Research Education and Scientific Methods (IJARESM), ISSN 2455-6211, Volume 13, Issue 4 · April 2025.',
  },
]

export interface Certification {
  title: string
  issuer: string
  icon: LucideIcon
  accent: 'gold' | 'flame'
}

export const certifications: Certification[] = [
  { title: 'Network Essentials', issuer: 'Cisco', icon: Network, accent: 'gold' },
  { title: 'Data Analytics', issuer: 'IBM COGNOS', icon: BarChart3, accent: 'flame' },
  { title: 'DevOps', issuer: 'GUVI', icon: Workflow, accent: 'flame' },
  { title: 'Python Programming Bootcamp', issuer: '15-Day Intensive Bootcamp', icon: Terminal, accent: 'gold' },
]
