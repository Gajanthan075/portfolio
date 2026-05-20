import {
  FaReact,
  FaHtml5,
  FaCss3,
  FaCode,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPython,
  FaJava,
  FaDocker,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTypescript,
  SiTailwindcss,
  SiSpringboot,
  SiFlask,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiJupyter,
  SiPostman,
  SiFigma,
  SiCplusplus,
  SiAngular,
  SiTensorflow,
} from "react-icons/si";
import { BiLogoJavascript } from "react-icons/bi";
import { VscVscode } from "react-icons/vsc";
import { MdDataExploration, MdOutlineApi } from "react-icons/md";

export const MENU_LINKS = [
  { id: "01", label: "Home", offset: -80, to: "hero" },
  { id: "02", label: "Skills", offset: -80, to: "skills" },
  { id: "03", label: "About", offset: -80, to: "about" },
  { id: "04", label: "Experience", offset: -80, to: "experience" },
  { id: "05", label: "Research", offset: -80, to: "research" },
  { id: "06", label: "Projects", offset: -80, to: "projects" },
  { id: "07", label: "Contact", offset: -80, to: "contact" },
];

export const HERO = {
  greeting: "👋 Hi, I'm",
  name: "Subramaniyam Gajanthan",
  title: "Full-Stack Developer & Machine Learning Enthusiast",
  tagline:
    "I am a motivated ICT (Honours) undergraduate with strong skills in full-stack web development and machine learning. I have hands-on experience building scalable applications using modern frameworks and developing end-to-end machine learning pipelines for real-world remote sensing problems. Passionate about building efficient, data-driven systems.",
};

export const SKILL_CATEGORIES = [
  {
    id: "01",
    category: "Programming Languages",
    icon: FaPython,
    skills: [
      { name: "Python", icon: FaPython },
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: BiLogoJavascript },
      { name: "SQL", icon: SiMysql },
      { name: "C++", icon: SiCplusplus },
      { name: "MATLAB", icon: FaCode },
    ],
  },
  {
    id: "02",
    category: "Frontend Development",
    icon: FaReact,
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "Angular", icon: SiAngular },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3 },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    id: "03",
    category: "Backend Development",
    icon: SiSpringboot,
    skills: [
      { name: "Spring Boot (REST APIs, MVC)", icon: SiSpringboot },
      { name: "Flask", icon: SiFlask },
    ],
  },
  {
    id: "04",
    category: "Databases",
    icon: SiMongodb,
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Firebase Firestore", icon: SiFirebase },
    ],
  },
  {
    id: "05",
    category: "Tools & Platforms",
    icon: FaDocker,
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Jupyter Notebook", icon: SiJupyter },
      { name: "Google Colab", icon: SiJupyter },
      { name: "Docker", icon: FaDocker },
      { name: "Postman", icon: SiPostman },
      { name: "Figma", icon: SiFigma },
      { name: "cPanel", icon: VscVscode },
    ],
  },
  {
    id: "06",
    category: "Core Concepts",
    icon: SiTensorflow,
    skills: [
      { name: "Machine Learning", icon: SiTensorflow },
      { name: "Deep Learning", icon: SiTensorflow },
      { name: "Data Mining", icon: MdDataExploration },
      { name: "RESTful APIs", icon: MdOutlineApi },
      { name: "Agile Development", icon: FaGitAlt },
    ],
  },
];

export const EXPERIENCE = [
  {
    id: "01",
    role: "Software Engineer Intern",
    company: "Sensze Technologies Pvt. Ltd.",
    location: "Remote",
    period: "May 2025 – October 2025",
    highlights: [
      "Developed responsive interfaces using Angular (TypeScript) for an e-commerce platform, implementing login/registration forms, pagination, and modal components with seamless REST API integration.",
      "Designed and built React-based landing pages and contributed to the company's official website, improving UI/UX and overall performance.",
      "Designed normalized MySQL database schemas for user and application data.",
      "Managed feature branches in Git, resolved merge conflicts, and participated in peer code reviews.",
      "Worked in an Agile team environment, contributing to sprint planning and iterative delivery cycles.",
    ],
  },
];

export const RESEARCH_PROJECT = {
  id: "01",
  title: "Carbon Sequestration Estimation in Paddy Fields Using SAR Data",
  type: "Final Year Research Project",
  period: "July 2021 – March 2026",
  description:
    "Designed and implemented an end-to-end ML pipeline to estimate soil organic carbon (SOC) in Sri Lankan paddy fields using Synthetic Aperture Radar (SAR) satellite data.",
  achievements: [
    "Built a CNN model for land use/land cover classification of paddy field regions from SAR imagery.",
    "Developed a Gradient Boosting Regressor to predict SOC values from extracted SAR features, achieving quantitative estimation of carbon sequestration.",
    "Performed data preprocessing, feature extraction, and model evaluation on remote sensing datasets suited for cloud-penetrating, all-weather tropical monitoring.",
  ],
  tools: ["Python", "TensorFlow/Keras", "scikit-learn", "MATLAB", "Google Colab", "Jupyter Notebook", "Google Earth Engine"],
  publicationLink: "University of Vavuniya Digital Repository",
};

export const PROJECTS = [
  {
    id: 1,
    title: "Financio: Personal Finance Tracker",
    description:
      "Built a full-stack financial dashboard enabling users to track expenses, manage income, and monitor financial goals with data-driven visual insights. Implemented an ETL flow for transaction data ingestion and visualization with time-series charts.",
    features: [
      "JWT/session-based authentication",
      "Multi-account management",
      "Subscription reminders",
      "Dark mode support",
    ],
    tags: ["React", "Tailwind CSS", "Flask", "MongoDB"],
    github: "https://github.com/Gajanthan075/Finance_Tracker",
  },
  {
    id: 2,
    title: "UniMarket: Campus E-Commerce Platform",
    description:
      "Developed a full-stack platform enabling university students to buy, sell, and exchange items within their campus community. Implemented secure authentication, product listings, and search/filter functionality.",
    tags: ["Java", "Spring Boot", "MySQL", "React", "Tailwind CSS"],
    github: "https://github.com/Gajanthan075/Unimarket-Place",
  },
  {
    id: 3,
    title: "Employee Shift Tracker",
    description:
      "Built a full-stack shift management application enabling users to track working hours, manage shifts (start, pause, resume, end), and record geolocation during check-in/check-out.",
    features: [
      "JWT-based authentication",
      "Interactive dashboards",
      "Real-time shift monitoring",
    ],
    tags: ["React.js", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Gajanthan075/Employee-Shift-Management",
  },
  {
    id: 4,
    title: "Movie Explorer App",
    description:
      "Developed a React-based movie exploration app enabling users to search, view, and discover trending movies in real time using the TMDb API.",
    features: [
      "User authentication (Firebase)",
      "Favorites management",
      "Infinite scrolling",
      "Light/dark mode",
    ],
    tags: ["React", "Redux Toolkit", "Material UI", "Axios", "Firebase"],
    github: "https://github.com/Gajanthan075/MovieExplorer",
  },
  {
    id: 5,
    title: "Budget Buddy: Budget Tracker",
    description:
      "Developed a fully responsive budgeting web application enabling users to track daily expenses and monitor financial balance in real time.",
    tags: ["React", "Vite", "React Router DOM", "CSS"],
    github: "https://github.com/Gajanthan075/Budget_App",
  },
];

export const ABOUT_ME = {
  content:
    "I am a motivated ICT (Honours) undergraduate with strong skills in full-stack web development and machine learning. I have hands-on experience building scalable applications using modern frameworks and developing end-to-end machine learning pipelines for real-world remote sensing problems. Passionate about building efficient, data-driven systems.",

  socialLinks: [
    {
      id: 1,
      name: "LinkedIn",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/yourprofile",
    },
    {
      id: 2,
      name: "GitHub",
      icon: FaGithub,
      link: "https://github.com/yourprofile",
    },
    {
      id: 3,
      name: "Facebook",
      icon: FaFacebook,
      link: "https://www.facebook.com/yourprofile",
    },
    {
      id: 4,
      name: "Instagram",
      icon: FaInstagram,
      link: "https://www.instagram.com/yourprofile",
    },
  ],
  email: "gajanthansubrmaniyam@gmail.com",
  phone: "0781723124",
};
