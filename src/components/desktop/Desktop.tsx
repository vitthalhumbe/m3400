"use client";
import { useState, useEffect } from "react";
import { useWindowDrag } from "@/hooks/useWindowDrag";
import { useWindowManager } from "@/hooks/useWindowManager";
import { useIsMobile } from "@/hooks/useIsMobile";
import MobileOS from "../mobile/MobileOS";
import AppWindow from "../windows/AppWindow";
import Dock from "./Dock";
import { City, Sky, Pixel, Player } from "./Retro";

const links = [
  ["Resume.pdf", "/Resume.pdf", "file"],
  ["LeetCode", "https://leetcode.com/vitthal_28", "code"],
  ["GitHub", "https://github.com/vitthalhumbe", "cat"],
  ["LinkedIn", "https://www.linkedin.com/in/vitthal-humbe-9a8b12264", "in"],
] as const;

export default function Desktop() {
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
  if (mobile) return <MobileOS />;
  return (
    <main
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
        <aside className="shortcuts">
          {links.map(([name, url, Icon]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              <Pixel name={Icon} />
              {name}
            </a>
          ))}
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
                <p>Computer Engineer</p>
                <button className="view" onClick={() => openWindow("projects")}>
                  View projects ↗
                </button>
              </div>
              <City />
            </div>
            <div className="info">
              <span>
                <Pixel name="pin" /> Kolhapur, India
              </span>
              <span>40+ projects</span>
              <span>
                {time.toLocaleDateString("en-US", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>
          </section>
        )}
        {windows.map((w) => (
          <AppWindow
            key={w.id}
            id={w.id}
            zIndex={w.zIndex}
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
          <a href={links[3][1]} target="_blank" rel="noreferrer">
            Connect
          </a>
        </div>
      )}
    </main>
  );
}
