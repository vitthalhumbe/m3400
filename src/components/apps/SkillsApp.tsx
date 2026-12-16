"use client";
import { useState } from "react";
import TechnicalSkills from "./TechnicalSkills";
import SoftSkills from "./SoftSkills";
import Tabs from "../windows/Tabs";

export default function SkillsApp() {
  const [active, setActive] = useState("technical");
  return (
    <div className="flex h-full flex-col">
      <Tabs
        tabs={[
          { id: "technical", label: "Technical Skills" },
          { id: "soft", label: "Soft Skills" },
        ]}
        activeTab={active}
        onChange={setActive}
      />
      <div className="flex-1 overflow-hidden">
        {active === "technical" ? <TechnicalSkills /> : <SoftSkills />}
      </div>
    </div>
  );
}
