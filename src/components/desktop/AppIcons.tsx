import { Pixel } from "./Retro";
function sprite(name: string) {
  return function AppIcon({
    size = 22,
    className = "",
  }: {
    size?: number;
    className?: string;
    strokeWidth?: number;
  }) {
    return (
      <span
        className={"app-icon " + className}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <Pixel name={name} />
      </span>
    );
  };
}
export const Terminal = sprite("code"),
  Cpu = sprite("chip"),
  LayoutTemplate = sprite("computer"),
  GraduationCap = sprite("cap"),
  MapPin = sprite("pin"),
  Calendar = sprite("calendar"),
  Award = sprite("star"),
  Sparkles = sprite("star"),
  BookOpen = sprite("book"),
  TrendingUp = sprite("arrow"),
  Hammer = sprite("chip"),
  Mail = sprite("mail"),
  Github = sprite("cat"),
  Linkedin = sprite("in"),
  Instagram = sprite("camera"),
  ArrowUpRight = sprite("arrow"),
  Pencil = sprite("pencil"),
  Palette = sprite("brush"),
  Music = sprite("note"),
  Feather = sprite("file"),
  Box = sprite("cube"),
  Library = sprite("book"),
  Crown = sprite("crown"),
  ExternalLink = sprite("arrow"),
  FileText = sprite("file"),
  Image = sprite("picture");
export { X } from "lucide-react";
