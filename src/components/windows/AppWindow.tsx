"use client";

import { useState, useEffect } from "react";
import { useWindowDrag } from "@/hooks/useWindowDrag";
import QuickOverview from "../apps/QuickOverview";
import { apps, overview } from "../desktop/Dock";
import type { AppID } from "@/types/window";

import SkillsApp from "../apps/SkillsApp";
import ProjectsApp from "@/components/apps/ProjectsApp";
import AboutApp from "@/components/apps/AboutApp";
import ContactApp from "../apps/ContactApp";
import Mission34App from "../apps/Mission34App";
import Hobbies from "../apps/Hobbies";

type AppWindowProps = {
  id: AppID;
  zIndex: number;
  onOpen: (id: AppID) => void;
  onFocus: (id: AppID) => void;
  onClose: (id: AppID) => void;
  onMinimize?: (id: AppID) => void;
};

export default function AppWindow({
  id,
  zIndex,
  onOpen,
  onFocus,
  onClose,
  onMinimize,
}: AppWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const drag = useWindowDrag(isMaximized);
  const app = id === "overview" ? overview : apps.find((a) => a.id === id);
  useEffect(() => setIsMinimized(false), [zIndex]);

  return (
    <div
      hidden={isMinimized}
      onPointerDownCapture={() => onFocus(id)}
      className="retro-window absolute flex flex-col overflow-hidden"
      style={{
        ...drag.style,
        zIndex,
        width: isMaximized ? "100%" : "min(90vw, 940px)",
        height: isMaximized ? "100%" : "82%",
        left: isMaximized ? 0 : "max(5vw, 50% - 470px)",
        top: isMaximized ? 0 : "9%",
      }}
    >
      <div
        {...drag.handle}
        onDoubleClick={(e) => {
          if (!(e.target as Element).closest("button"))
            setIsMaximized((v) => !v);
        }}
        className="retro-title"
        style={{ cursor: isMaximized ? "default" : "move" }}
      >
        {app?.icon}
        <strong>{app?.label}</strong>
        <i />
        <div className="flex w-24 items-center justify-end gap-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMinimized(true);
              if (onMinimize) onMinimize(id);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-md bg-transparent text-neutral-400 hover:bg-neutral-800 hover:text-white"
            aria-label="Minimize"
          >
            <span className="mb-1 text-md font-medium leading-none">-</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMaximized(!isMaximized);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-md bg-transparent text-neutral-400 hover:bg-neutral-800 hover:text-white"
            aria-label={isMaximized ? "Restore" : "Maximize"}
          >
            {isMaximized ? (
              <div className="relative h-3 w-3">
                <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 border-[1.5px] border-neutral-400" />
                <div className="absolute bottom-0 left-0 h-2.5 w-2.5 border-[1.5px] border-neutral-400 bg-[#0d0d0d]" />
              </div>
            ) : (
              <div className="h-3 w-3 border-[1.5px] border-neutral-400" />
            )}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-md bg-transparent text-neutral-400 hover:bg-red-500/90 hover:text-white"
            aria-label="Close"
          >
            <span className="text-[15px] font-bold">✕</span>
          </button>
        </div>
      </div>

      <div className="h-[1px] w-full bg-neutral-800/80" />
      <div data-app={id} className="retro-app relative flex-1 overflow-hidden">
        {id === "overview" && <QuickOverview open={onOpen} />}
        {id === "about" && <AboutApp />}
        {id === "projects" && <ProjectsApp />}
        {id === "skills" && <SkillsApp />}
        {id === "mission34" && <Mission34App />}
        {id === "contact" && <ContactApp />}
        {id === "hobbies" && <Hobbies />}
      </div>
    </div>
  );
}
