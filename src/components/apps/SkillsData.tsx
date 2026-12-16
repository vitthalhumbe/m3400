import {
  SiC,
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiTypescript,
  SiFastapi,
  SiLlvm,
  SiGnu,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiNextdotjs,
  SiTailwindcss,
  SiAndroid,
  SiFlutter,
  SiScikitlearn,
  SiPandas,
  SiTensorflow,
  SiPytorch,
  SiSqlite,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiLinux,
  SiPostman,
  SiAmazonwebservices,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

export const technicalSkills = [
  {
    title: "Programming",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: SiPython },
      { name: "Java", icon: FaJava },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    title: "Systems Programming",
    skills: [
      { name: "Compiler Design", icon: SiCplusplus },
      { name: "LLVM", icon: SiLlvm },
      { name: "Memory Management", icon: SiC },
      { name: "Language Design", icon: SiCplusplus },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML & CSS", icon: SiHtml5 },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "FastAPI", icon: SiFastapi },
    ],
  },
  {
    title: "App Development",
    skills: [
      { name: "Android (Java)", icon: SiAndroid },
      { name: "Flutter", icon: SiFlutter },
    ],
  },
  {
    title: "AI/ML",
    skills: [
      { name: "Machine Learning", icon: SiScikitlearn },
      { name: "Deep Learning", icon: SiPytorch },
      { name: "Generative AI", icon: SiTensorflow },
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Pandas", icon: SiPandas },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "PyTorch", icon: SiPytorch },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "SQLite", icon: SiSqlite },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Linux", icon: SiLinux },
      { name: "GCC", icon: SiGnu },
      { name: "Postman", icon: SiPostman },
      { name: "AWS (Basics)", icon: SiAmazonwebservices },
    ],
  },
];
