import {
  profileLinks,
  role,
  intro,
  achievements,
  academics,
  beryLinks,
} from "./profile";
import { technicalSkills } from "./SkillsData";
import { bery, m34Projects } from "./ProjectsData";
import { edu } from "./AboutEducationData";
import { BeryLogo } from "./WelcomeContent";
import { Pixel } from "../desktop/Retro";
import type { AppID } from "@/types/window";

const highlights = [
  {
    project: bery,
    url: beryLinks.live,
    text: "Co-creator of a statically typed language with a C++ frontend and LLVM backend.",
  },
  {
    project: m34Projects.find((p) => p.id === "m3402")!,
    url: undefined,
    text: "Machine learning algorithms implemented in C++ and Python.",
  },
];
const links = [
  ["Resume", profileLinks.resume, "file"],
  ["GitHub", profileLinks.github, "cat"],
  ["LinkedIn", profileLinks.linkedin, "in"],
  [profileLinks.email, "mailto:" + profileLinks.email, "mail"],
];
export default function QuickOverview({ open }: { open: (id: AppID) => void }) {
  return (
    <article className="quick">
      <header>
        <h2>Vitthal Humbe</h2>
        <strong>{role}</strong>
        <p>{intro}</p>
      </header>
      <nav aria-label="Professional links">
        {links.map(([name, url, icon]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            <Pixel name={icon} />
            {name}
          </a>
        ))}
      </nav>
      <div className="overview-grid">
        <section>
          <h3>Featured projects</h3>
          {highlights.map(({ project, url, text }) => (
            <div className="quick-project" key={project.id}>
              <a href={url ?? project.github} target="_blank" rel="noreferrer">
                {project === bery ? <BeryLogo /> : <Pixel name="chip" />}
                {project.title} ↗
              </a>
              <p>{text}</p>
            </div>
          ))}
          <button onClick={() => open("mission34")}>Open Mission 34</button>
        </section>
        <section>
          <h3>Academic highlights</h3>
          <strong>{edu[0].title}</strong>
          <p>{edu[0].grade}</p>
          <p>{edu[1].grade}</p>
          {achievements.slice(1).map((a) => (
            <div key={a} className="award-line">
              <Pixel name="star" />
              {a}
            </div>
          ))}
        </section>
      </div>
      <section className="quick-skills">
        <h3>Technical skills</h3>
        <p>
          {technicalSkills
            .filter((group) =>
              ["Programming", "Systems Programming", "AI/ML"].includes(
                group.title,
              ),
            )
            .flatMap((group) => group.skills.map((skill) => skill.name))
            .join(" · ")}
        </p>
        <button onClick={() => open("skills")}>All skills</button>
        <button onClick={() => open("contact")}>Contact</button>
      </section>
    </article>
  );
}
