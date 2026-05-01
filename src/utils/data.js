import {
  FaReact,
  FaHtml5,
  FaCss3,
  FaNodeJs,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import { BiLogoJavascript } from "react-icons/bi";

import { SiExpress, SiMongodb, SiMysql, SiWebpack } from "react-icons/si";

import {
  VscVscode,
  VscCommentUnresolved,
  VscTerminalPowershell,
} from "react-icons/vsc";

import { FaGitAlt, FaXTwitter, FaDribbble } from "react-icons/fa6";

import { MdGroups3 } from "react-icons/md";

import PROJECT_IMG_1 from "../assets/images/project1.png";
import PROJECT_IMG_2 from "../assets/images/project2.png";
import PROJECT_IMG_3 from "../assets/images/project3.png";
import PROJECT_IMG_4 from "../assets/images/project4.png";
import PROJECT_IMG_5 from "../assets/images/project5.png";
import PROJECT_IMG_6 from "../assets/images/project6.png";

export const MENU_LINKS = [
  { id: "01", label: "Home", offset: 100, to: "hero" },
  { id: "02", label: "Skills", offset: -80, to: "skills" },
  { id: "03", label: "Projects", offset: -80, to: "projects" },
  { id: "04", label: "About me ", offset: -80, to: "aboutme" },
  { id: "05", label: "Contact", offset: -80, to: "contact" },
];

export const STATS = [
  { id: "01", count: "0", label: "years of \nExperience" },
  { id: "02", count: "0", label: "Certifications \nEarned" },
  { id: "03", count: "4", label: "Projects \nCompleted" },
];

export const SKILL_TABS = [
  { id: "01", label: "All", value: "all" },
  { id: "02", label: "Frontend", value: "frontend" },
  { id: "03", label: "Backend", value: "backend" },
  { id: "04", label: "Tools", value: "tools" },
  { id: "05", label: "Skills", value: "soft-skills" },
];

export const SKILLS = [
  {
    id: "01",
    icon: FaHtml5,
    skill: "HTML",
    progress: 95,
    type: "frontend",
    description:
      "Proficient in writing semantic HTML to structure web content effectively and ensure accessibility.",
  },
  {
    id: "02",
    icon: FaCss3,
    skill: "CSS",
    progress: 85,
    type: "frontend",
    description:
      "Skilled in styling web pages using CSS, including modern techniques like Flexbox and Grid for responsive layouts.",
  },
  {
    id: "03",
    icon: BiLogoJavascript,
    skill: "JavaScript",
    progress: 75,
    type: "frontend",
    description:
      "Experienced in writing clean and efficient JavaScript code to add interactivity and dynamic behavior to websites.",
  },
  {
    id: "04",
    icon: FaReact,
    skill: "React",
    progress: 75,
    type: "frontend",
    description:
      "Proficient in building reusable UI components and managing application state with React, a popular JavaScript library.",
  },
  {
    id: "05",
    icon: FaNodeJs,
    skill: "Node.js",
    progress: 50,
    type: "backend",
    description:
      "Knowledgeable in server-side JavaScript with Node.js, capable of building APIs and handling backend logic.",
  },
  {
    id: "06",
    icon: SiExpress,
    skill: "Express.js",
    progress: 50,
    type: "backend",
    description:
      "Familiar with Express.js, a web application framework for Node.js, to create robust and scalable web applications.",
  },
  {
    id: "07",
    icon: SiMongodb,
    skill: "MongoDB",
    progress: 75,
    type: "database",
    description:
      "Understanding of NoSQL databases, particularly MongoDB, for storing and retrieving data in a flexible format.",
  },
  {
    id: "08",
    icon: SiMysql,
    skill: "MySQL",
    progress: 80,
    type: "database",
    description:
      "Proficient in working with relational databases like MySQL, using SQL to manage and query data effectively.",
  },
  {
    id: "09",
    icon: FaGitAlt,
    skill: "Git",
    progress: 60,
    type: "soft-skills",
    description:
      "Skilled in using Git for version control, collaborating with others, and managing code changes efficiently.",
  },
  {
    id: "10",
    icon: SiWebpack,
    skill: "Webpack",
    progress: 80,
    type: "tools",
    description:
      "Knowledgeable in using Webpack to bundle and optimize assets for web applications, improving performance.",
  },
];

export const PROJECTS = [
  {
    id: 1,
    title:
      "Portfolio Website Using React JS and Tailwind CSS | Portfolio Website in React.Js",
    image: PROJECT_IMG_1,
    tags: ["React", "Tailwind CSS"],
  },
  {
    id: 2,
    title:
      "Portfolio Website Using React JS and Tailwind CSS | Portfolio Website in React.Js",
    image: PROJECT_IMG_2,
    tags: ["React", "Tailwind CSS"],
  },
  {
    id: 3,
    title:
      "Portfolio Website Using React JS and Tailwind CSS | Portfolio Website in React.Js",
    image: PROJECT_IMG_3,
    tags: ["React", "Tailwind CSS"],
  },
  {
    id: 4,
    title:
      "Portfolio Website Using React JS and Tailwind CSS | Portfolio Website in React.Js",
    image: PROJECT_IMG_4,
    tags: ["React", "Tailwind CSS"],
  },
  {
    id: 5,
    title:
      "Full Stack Polling App using MERN Stack | MongoDB, Express, React, Node.js | MERN Project",
    image: PROJECT_IMG_5,
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: 6,
    title: "Responsive Website Using React JS & Tailwind CSS",
    image: PROJECT_IMG_6,
    tags: ["React", "Tailwind CSS"],
  },
];

export const ABOUT_ME = {
  content:
    "I'm a passionate and creative web developer with 10+ years of experience building modern and user-friendly websites and applications. I specialize in front-end development using React, HTML, CSS, and JavaScript, and I also have experience with back-end technologies like Node.js and Express.js. I'm always eager to learn new technologies and improve my skills to deliver high-quality work.",

  socialLinks: [
    {
      id: 1,
      icon: FaFacebook,
      link: "https://www.facebook.com/yourprofile", 
    },
    {
      id: 2,
      icon: FaInstagram,
      link: "https://www.instagram.com/yourprofile", 
    },
    {
      id: 3,
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/yourprofile", 
    },
    {
      id: 4,
      icon: FaXTwitter,
      link: "https://twitter.com/yourprofile", 
    },
    {
      id: 5,
      icon: FaDribbble,
      link: "https://dribbble.com/yourprofile",
    },
    {
      id: 6,
      icon: FaGitAlt,
      link: "https://github.com/yourprofile", 
    },
  ],
  email: "gajanthansubrmaniyam@gmail.com",
  phone: "0781723124",
  website: "https://www.google.com",
};

export const TOOLS = [
  {
    id: 1,
    icon: VscVscode,
    name: "VS Code",
  },
  {
    id: 2,
    icon: VscTerminalPowershell,
    name: "Powershell",
  },
  {
    id: 3,
    icon: SiWebpack,
    name: "Webpack",
  },
  {
    id: 4,
    icon: FaGitAlt,
    name: "Git",
  },
  {
    id: 5,
    icon: VscCommentUnresolved,
    name: "Git",
  },
];

export const SOFT_SKILLS = [
  {
    id: "11", // New ID
    icon: MdGroups3, // Or a more appropriate icon
    skill: "Teamwork",
    progress: 90, // Adjust as needed
    type: "soft-skills",
    description:
      "Proven ability to collaborate effectively with cross-functional teams to achieve project goals.",
  },
  {
    id: "12", // New ID
    icon: MdGroups3, // Or a more appropriate icon
    skill: "Communication",
    progress: 85, // Adjust as needed
    type: "soft-skills",
    description:
      "Excellent written and verbal communication skills, enabling clear and concise information sharing.",
  },
];
