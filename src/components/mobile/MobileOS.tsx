"use client";

import { useState, useEffect } from "react";
import { BeryLogo } from "../apps/WelcomeContent";
import { role, beryLinks, profileLinks } from "../apps/profile";
import QuickOverview from "../apps/QuickOverview";
import Link from "next/link";
import { apps, overview } from "../desktop/Dock";
import { Sky, City, Pixel } from "../desktop/Retro";
import { motion, AnimatePresence } from "framer-motion";
import {
  Signal,
  Wifi,
  BatteryFull,
  ArrowLeft,
  Circle,
  Square,
  X,
} from "lucide-react";
import type { AppID } from "@/types/window";

import AboutApp from "@/components/apps/AboutApp";
import ProjectsApp from "@/components/apps/ProjectsApp";
import SkillsApp from "@/components/apps/SkillsApp";
import Mission34App from "@/components/apps/Mission34App";
import ContactApp from "@/components/apps/ContactApp";
import Hobbies from "@/components/apps/Hobbies";

const links = [
  { label: "Bery", icon: <BeryLogo />, bg: "", url: beryLinks.live },
  {
    label: "Resume",
    icon: <Pixel name="file" />,
    bg: "bg-red-500",
    url: profileLinks.resume,
  },
  {
    label: "LeetCode",
    icon: <Pixel name="code" />,
    bg: "bg-yellow-500",
    url: "https://leetcode.com/vitthal_28",
  },
  {
    label: "GitHub",
    icon: <Pixel name="cat" />,
    bg: "bg-neutral-700",
    url: profileLinks.github,
  },
  {
    label: "LinkedIn",
    icon: <Pixel name="in" />,
    bg: "bg-blue-600",
    url: profileLinks.linkedin,
  },
];

function renderAppContent(id: AppID, open: (id: AppID) => void) {
  switch (id) {
    case "overview":
      return <QuickOverview open={open} />;
    case "about":
      return <AboutApp />;
    case "projects":
      return <ProjectsApp />;
    case "skills":
      return <SkillsApp />;
    case "mission34":
      return <Mission34App />;
    case "contact":
      return <ContactApp />;
    case "hobbies":
      return <Hobbies />;
    default:
      return null;
  }
}

export default function MobileOS() {
  const [time, setTime] = useState(new Date());
  const [openApps, setOpenApps] = useState<AppID[]>([]);
  const [activeApp, setActiveApp] = useState<AppID | null>(null);
  const [showRecents, setShowRecents] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  const formatStatusTime = (d: Date) =>
    d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    });

  const formatDate = (d: Date) =>
    d
      .toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
      .toUpperCase();

  const launchApp = (id: AppID) => {
    setOpenApps((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveApp(id);
    setShowRecents(false);
  };

  const goHome = () => {
    setActiveApp(null);
    setShowRecents(false);
  };

  const goBack = () => {
    if (showRecents) return setShowRecents(false);
    if (activeApp) return goHome();
  };

  const toggleRecents = () => {
    setShowRecents((v) => !v);
  };

  const closeFromRecents = (id: AppID) => {
    setOpenApps((prev) => prev.filter((a) => a !== id));
    if (activeApp === id) setActiveApp(null);
  };

  return (
    <div className="phone relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#050505] font-sans text-white select-none">
      <Sky />
      <div className="phone-status z-40 flex items-center justify-between px-5 py-1  text-xs font-medium text-neutral-200">
        <span>{formatStatusTime(time)}</span>
        <div className="flex items-center gap-1.5">
          <Signal size={14} />
          <Wifi size={14} />
          <BatteryFull size={16} />
        </div>
      </div>

      {/* Main content area */}
      <div className="relative flex-1 overflow-hidden">
        {/* Home screen */}
        <div className="absolute inset-0 overflow-y-auto">
          <div className="mobile-home">
            <div className="bevel mobile-card">
              <div className="caption">
                portfolio.exe
                <span />
                {formatDate(time)}
              </div>
              <div className="mobile-bio">
                <div>
                  <h1>
                    Vitthal
                    <br />
                    <span>Humbe</span>
                  </h1>
                  <p>{role}</p>
                </div>
                <City />
              </div>
              <button
                className="quick-link"
                onClick={() => launchApp("overview")}
              >
                Quick Overview
              </button>
            </div>
            <div className="mobile-apps">
              <Link
                className="mobile-blog flex flex-col items-center gap-1.5"
                href="/blog"
              >
                <div className="flex items-center justify-center">
                  <Pixel name="book" />
                </div>
                <span>Blogs.exe</span>
              </Link>
              {apps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => launchApp(app.id)}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl  text-white shadow-lg active:scale-95 transition-transform`}
                  >
                    {app.icon}
                  </div>
                  <span className="text-[10px] font-medium text-neutral-300 text-center leading-tight">
                    {app.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mobile-links">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    "flex flex-col items-center gap-1.5 " +
                    (link.label === "Bery" ? "bery-shortcut" : "")
                  }
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${link.bg} text-white shadow-lg active:scale-95 transition-transform`}
                  >
                    {link.icon}
                  </div>
                  <span className="text-[10px] font-medium text-neutral-300 text-center leading-tight">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Active app, full screen, no header chrome */}
        <AnimatePresence>
          {activeApp && !showRecents && (
            <motion.div
              data-app={activeApp}
              key={activeApp}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="retro-app absolute inset-0 z-30 flex flex-col overflow-y-auto bg-[#0a0a0a] px-3 pt-2"
            >
              {renderAppContent(activeApp, launchApp)}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recents (app switcher) */}
        <AnimatePresence>
          {showRecents && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="switcher absolute inset-0 z-40 flex flex-col bg-[#050505]/98 backdrop-blur-xl"
            >
              <div className="px-5 pt-5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                Recent Apps
              </div>

              {openApps.length === 0 ? (
                <div className="flex flex-1 items-center justify-center text-sm text-neutral-500">
                  No recent apps
                </div>
              ) : (
                <div className="flex flex-1 items-center gap-4 overflow-x-auto px-5 py-6 snap-x snap-mandatory">
                  {openApps.map((id) => {
                    const meta =
                      id === "overview"
                        ? overview
                        : apps.find((a) => a.id === id)!;
                    return (
                      <div
                        key={id}
                        className="relative flex h-[60vh] w-[62vw] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl"
                      >
                        <button
                          onClick={() => launchApp(id)}
                          className="flex h-full w-full flex-col items-center justify-center gap-4 bg-neutral-900"
                        >
                          <div
                            className={`flex h-16 w-16 items-center justify-center rounded-2xl  text-white shadow-lg`}
                          >
                            {meta.icon}
                          </div>
                          <span className="text-sm font-semibold text-neutral-200">
                            {meta.label}
                          </span>
                        </button>

                        <button
                          onClick={() => closeFromRecents(id)}
                          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800/90 text-neutral-300 active:scale-95"
                          aria-label={`Close ${meta.label}`}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {openApps.length > 0 && (
                <button
                  onClick={() => {
                    setOpenApps([]);
                    setActiveApp(null);
                  }}
                  className="mx-auto mb-4 rounded-full border border-neutral-800 px-4 py-1.5 text-xs font-medium text-neutral-400 active:scale-95"
                >
                  Clear all
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Android nav bar */}
      <div className="mobile-nav relative z-40 flex items-center justify-around border-t border-neutral-900 bg-[#050505] px-8 py-3 pb-[env(safe-area-inset-bottom,12px)]">
        <button
          aria-label="Back"
          onClick={goBack}
          className="text-neutral-400 active:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          aria-label="Home"
          onClick={goHome}
          className="text-neutral-400 active:text-white"
        >
          <Circle size={20} />
        </button>
        <button
          aria-label="Recent apps"
          onClick={toggleRecents}
          className={`active:text-white ${showRecents ? "text-white" : "text-neutral-400"}`}
        >
          <Square size={18} />
        </button>
      </div>
    </div>
  );
}
