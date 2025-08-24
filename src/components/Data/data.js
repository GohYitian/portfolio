import iotiLogo from "../../assets/ioti_logo.jpeg";
import fusionexLogo from "../../assets/fusionex_logo.jpeg";
import ReactJS from "../../assets/reactjs.png";

export const contactInfo = {
  linkedin: "https://www.linkedin.com/in/yitian-goh",
  github: "https://github.com/GOHYITIAN",
  youtube: "",
  phoneNumber: "+601111703015",
  email: "yitiangoh@gmail.com",
  whatsapp: "https://wa.me/601111703015",
};

export const introduction = {
  name: "Goh Yitian",
  title: "Full Stack Developer",
  description: `I am a full-stack developer with experience building 
  scalable website and mobile apps using ReactJs, NodeJs, TypeScript, 
  Flutter and MongoDb.`,
};

// src/Data/data.js
export const skillsets = [
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original-wordmark.svg",
    alt: "The logo icon for React",
    title: "React",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original-wordmark.svg",
    alt: "The logo icon for HTML 5",
    title: "HTML 5",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original-wordmark.svg",
    alt: "The logo icon for CSS3",
    title: "CSS 3",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original-wordmark.svg",
    alt: "The logo icon for GitHub",
    title: "GitHub",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
    alt: "The logo icon for NPM",
    title: "NPM",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg",
    alt: "The logo icon for NodeJS",
    title: "Node JS",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    alt: "The logo icon for TypeScript",
    title: "TypeScript",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg",
    alt: "The logo icon for mongoDB",
    title: "mongoDB",
  },
  {
    source:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg",
    alt: "The logo icon for MySQL",
    title: "MySQL",
  },
];

export const experiences = [
  {
    title: "Fullstack Developer",
    company: "Ioti Sdn. Bhd.",
    describe: `Designed and developed new features for the Manufacturing Execution System (MES)
                across web and mobile platforms, enhancing production efficiency and user experience.`,
    duration: "September 2024 - Current",
    reflink: "",
    icon: iotiLogo,
  },
  {
    title: "Web Developer Intern",
    company: "Fusionex Group",
    describe: `Developed and maintained multiple web applications using Angular (TypeScript) and
ASP.NET MVC, enhancing overall system usability and performance.`,
    duration: "September 2023 - February 2024",
    reflink: "",
    icon: fusionexLogo,
  },
];

export const projects = [
  {
    priority: 1,
    title: "Portfolio",
    describe: `A static web application to showcase professional experiences and skills. 
        Designed and deployed using React JS and GitHub Pages.`,
    youtube: "",
    github: "https://github.com/GohYitian/portfolio",
    techs: ["React JS", "GitHub Pages"],
    status: "Deployed",
    carousel: ReactJS,
  },
];
