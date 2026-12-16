import { academics } from "./profile";
export type Education = {
  title: string;
  field: string;
  institute: string;
  time: string;
  grade: string;
};
export const edu: Education[] = [
  {
    title: "B.Tech in Artificial Intelligence and Machine Learning",
    field: "Computer Science",
    institute: "Pimpri Chinchwad College of Engineering, Pune, MH, India",
    time: "2025-2028",
    grade:
      "Current CGPA: " +
      academics.cgpa +
      " · Semester V SGPA: " +
      academics.sgpa,
  },
  {
    title: "UG Diploma",
    field: "Artificial Intelligence & Machine Learning",
    institute: "New Institute of Technology, Kolhapur, MH, India",
    time: "2022-2025",
    grade: "Diploma Percentage: " + academics.diploma,
  },
];
