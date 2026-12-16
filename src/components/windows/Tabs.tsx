"use client";
import { Pixel } from "../desktop/Retro";

type Tab = { id: string; label: string; closable?: boolean };
type TabsProps = {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  onClose?: (id: string) => void;
};
export default function Tabs({
  tabs,
  activeTab,
  onChange,
  onClose,
}: TabsProps) {
  return (
    <div className="paper-tabs">
      {tabs.map((tab) => (
        <div key={tab.id} className={activeTab === tab.id ? "selected" : ""}>
          <button
            aria-pressed={activeTab === tab.id}
            onClick={() => onChange(tab.id)}
          >
            <Pixel name={tab.closable ? "file" : "folder"} />
            {tab.label}
          </button>
          {tab.closable && onClose && (
            <button
              aria-label={"Close " + tab.label}
              onClick={() => onClose(tab.id)}
            >
              ×
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
