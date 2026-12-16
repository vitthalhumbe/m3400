import type { AppID } from "@/types/window";

import { Pixel } from "./Retro";

export const apps = [
  { id: "about", label: "About Me", icon: <Pixel name="computer" /> },
  { id: "skills", label: "Skills", icon: <Pixel name="disk" /> },
  { id: "projects", label: "Projects", icon: <Pixel name="folder" /> },
  { id: "mission34", label: "Mission 34", icon: <Pixel name="rocket" /> },
  { id: "hobbies", label: "Hobbies", icon: <Pixel name="heart" /> },
  { id: "contact", label: "Contact", icon: <Pixel name="mail" /> },
] as const;

export const overview = {
  id: "overview",
  label: "Quick Overview",
  icon: <Pixel name="file" />,
} as const;

export default function Dock({
  onOpen,
  onHome,
  open,
}: {
  onOpen: (id: AppID) => void;
  onHome: () => void;
  open: AppID[];
}) {
  return (
    <nav className="dock" aria-label="Applications">
      <button title="Clear desktop" onClick={onHome}>
        <Pixel name="star" />
        Home
      </button>
      {apps.map((a) => (
        <button
          key={a.id}
          className={open.includes(a.id) ? "running" : ""}
          onClick={() => onOpen(a.id)}
        >
          {a.icon}
          {a.label}
        </button>
      ))}
    </nav>
  );
}
