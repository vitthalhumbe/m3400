"use client";

import { bio, roles, role } from "./profile";
import {
  Terminal,
  Cpu,
  LayoutTemplate,
  BookOpen,
  Hammer,
} from "../desktop/AppIcons";

export default function AboutHome() {
  return (
    <div className="profile h-full w-full p-4 md:p-8 flex flex-col md:flex-row items-center justify-center-safe gap-6 md:gap-12 overflow-auto">
      <div className="portrait w-40 h-40 md:w-64 md:h-64 shrink-0 rounded-2xl border border-neutral-700/50 bg-neutral-800/50 shadow-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img
          src="/me.png"
          alt="Vitthal Humbe"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
          <span className="text-xs font-mono text-white/90 uppercase tracking-widest">
            Online
          </span>
        </div>
      </div>
      <div className="max-w-2xl flex-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono mb-4 uppercase tracking-widest">
          <Terminal size={14} /> Root User
        </div>

        <h1 className="text-3xl md:text-7xl font-bold text-white tracking-tight mb-2">
          Vitthal Humbe
        </h1>

        <p className="text-base md:text-xl text-neutral-400 font-mono mb-6">
          {role}
        </p>

        <div className="profile-copy">
          {bio.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {roles.map((label, index) => {
            const Icon = [Terminal, Cpu, BookOpen, Hammer][index];
            return (
              <div
                key={label}
                className="flex items-center gap-2 px-3 py-2 text-sm"
              >
                <Icon size={18} />
                {label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
