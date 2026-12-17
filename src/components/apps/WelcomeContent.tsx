import { achievements, academics, intro, beryLinks } from "./profile";
import type { AppID } from "@/types/window";

export function BeryLogo() {
  return <span className="bery-logo" aria-hidden="true" />;
}

export function WelcomeActions({ open }: { open: (id: AppID) => void }) {
  return (
    <>
      <div className="intro-text">{intro}</div>
      <div className="welcome-actions">
        <button className="view" onClick={() => open("mission34")}>
          View Projects ↗
        </button>
        <a
          className="view secondary"
          href={beryLinks.live}
          target="_blank"
          rel="noreferrer"
        >
          Explore Bery ↗
        </a>
      </div>
    </>
  );
}

export function Highlights() {
  return (
    <div className="info highlights">
      <span>
        <BeryLogo />
        {achievements[0]}
      </span>
      <span>40+ Projects</span>
      <span>{academics.cgpa} CGPA</span>
    </div>
  );
}
