"use client";
import { useState, useEffect } from "react";
import { useWindowDrag } from "@/hooks/useWindowDrag";
import { useWindowManager } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/useIsMobile";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Post } from "@/lib/blogs";
import MobileOS from "../mobile/MobileOS";
import AppWindow from "../windows/AppWindow";
import Dock from "./Dock";
import { City, Sky, Pixel, Player } from "./Retro";

import { WelcomeActions, Highlights, BeryLogo } from "../apps/WelcomeContent";
import { role, beryLinks, profileLinks } from "../apps/profile";
const links = [
  ["Resume.pdf", profileLinks.resume, "file"],
  ["LeetCode", "https://leetcode.com/vitthal_28", "code"],
  ["GitHub", profileLinks.github, "cat"],
  ["LinkedIn", profileLinks.linkedin, "in"],
] as const;

export default function Desktop({ latest }: { latest?: Post }) {
  const reading = usePathname().startsWith("/blog");
  const mobile = useIsMobile();
  const manager = useWindowManager();
  const { windows, closeWindow, resetDesktop } = manager;
  const [welcomeFront, focusWelcome] = useState(false);
  const openWindow: typeof manager.openWindow = (id) => {
    focusWelcome(false);
    manager.openWindow(id);
  };
  const bringToFront: typeof manager.bringToFront = (id) => {
    focusWelcome(false);
    manager.bringToFront(id);
  };
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [theme, setTheme] = useState(0);
  const [time, setTime] = useState(() => new Date());
  const [mode, setMode] = useState<"normal" | "hidden" | "large" | "closed">(
    "normal",
  );
  useEffect(() => {
    const tick = setInterval(() => setTime(new Date()), 10000);
    const hide = () => setMenu(null);
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    document.addEventListener("click", hide);
    document.addEventListener("keydown", escape);
    return () => {
      clearInterval(tick);
      document.removeEventListener("click", hide);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const drag = useWindowDrag(mode === "large");
  const home = () => {
    drag.reset();
    resetDesktop();
    setMode("normal");
  };
  if (mobile === null) return null;
  if (mobile)
    return (
      <div inert={reading}>
        <MobileOS />
      </div>
    );
  return (
    <main
      inert={reading}
      className="retro"
      onContextMenu={(e) => {
        e.preventDefault();
        setMenu({
          x: Math.min(e.clientX, innerWidth - 200),
          y: Math.min(e.clientY, innerHeight - 215),
        });
      }}
    >
      <Sky theme={theme} />
      <div className="workspace">
        {latest && (
          <Link className="latest-note" href={"/blog/" + latest.slug}>
            <small>Latest post ↗</small>
            <strong>{latest.title}</strong>
            <time>{latest.date}</time>
          </Link>
        )}
        <aside className="shortcuts">
          <Link href="/blog">
            <Pixel name="book" />
            Blogs.exe
          </Link>
          {links.map(([name, url, Icon]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              <Pixel name={Icon} />
              {name}
            </a>
          ))}
          <a
            className="bery-shortcut"
            href={beryLinks.live}
            target="_blank"
            rel="noreferrer"
          >
            <BeryLogo />
            Bery
          </a>
          <button onClick={() => setTheme((theme + 1) % 3)}>
            <Pixel name="picture" />
            Wallpaper
          </button>
        </aside>
        {mode !== "hidden" && mode !== "closed" && (
          <section
            onPointerDownCapture={() => focusWelcome(true)}
            style={{
              ...drag.style,
              zIndex: welcomeFront
                ? Math.max(0, ...windows.map((w) => w.zIndex)) + 1
                : 0,
            }}
            className={"welcome bevel " + mode}
          >
            <div
              {...drag.handle}
              onDoubleClick={(e) => {
                if (!(e.target as Element).closest("button"))
                  setMode(mode === "large" ? "normal" : "large");
              }}
              className="caption"
            >
              <Pixel name="computer" />
              portfolio.exe
              <span />
              <small className="caption-place">
                Kolhapur, India ·{" "}
                {time.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  weekday: "short",
                })}
              </small>
              <button
                aria-label="Hide welcome"
                onClick={() => setMode("hidden")}
              >
                _
              </button>
              <button
                aria-label="Resize welcome"
                onClick={() => setMode(mode === "normal" ? "large" : "normal")}
              >
                □
              </button>
              <button
                aria-label="Close welcome"
                onClick={() => setMode("closed")}
              >
                ×
              </button>
            </div>
            <div className="links">
              <button
                className="quick-link"
                onClick={() => openWindow("overview")}
              >
                Quick Overview
              </button>
              <button onClick={() => openWindow("about")}>About Me</button>
              <button onClick={() => openWindow("projects")}>Projects</button>
              <button onClick={() => openWindow("contact")}>Contact</button>
            </div>
            <div className="intro">
              <div>
                <div className="greet">
                  <Pixel name="star" />
                  Hello, world!
                </div>
                <h1>
                  Vitthal
                  <br />
                  <span>Humbe</span>
                </h1>
                <p>{role}</p>
                <WelcomeActions open={openWindow} />
              </div>
              <City />
            </div>
            <Highlights />
          </section>
        )}
        {windows.map((w) => (
          <AppWindow
            key={w.id}
            id={w.id}
            zIndex={w.zIndex}
            onOpen={openWindow}
            onFocus={bringToFront}
            onClose={closeWindow}
          />
        ))}
      </div>
      <div className="taskbar bevel">
        <Dock
          onOpen={openWindow}
          onHome={home}
          open={windows.map((w) => w.id)}
        />
        <Player />
        <time>
          {time.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
        </time>
      </div>
      {menu && (
        <div className="context bevel" style={{ top: menu.y, left: menu.x }}>
          <button onClick={() => location.reload()}>Refresh</button>
          <button onClick={home}>Clean Desktop</button>
          <button onClick={() => setTheme((theme + 1) % 3)}>
            Next wallpaper
          </button>
          <a
            href="https://github.com/vitthalhumbe/m3400"
            target="_blank"
            rel="noreferrer"
          >
            View Source
          </a>
          <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
            Connect
          </a>
        </div>
      )}
    </main>
  );
}
