"use client";

import { useState } from "react";

export default function ExpandableTechList({ tech }: { tech: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const visibleTech = expanded ? tech : tech.slice(0, 4);

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="mb-2 flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={expanded}
        aria-controls="project-tech-list"
      >
        <span className="text-xs uppercase tracking-[0.2em] opacity-70">tech</span>
        {tech.length > 4 && (
          <span className="relative flex h-2.5 w-2.5 items-center justify-center opacity-70 sm:h-3 sm:w-3" aria-hidden="true">
            <span
              className={`absolute h-[1px] w-full rounded-full bg-current transition-transform duration-500 ${
                expanded ? "rotate-45" : "rotate-0"
              }`}
            />
            <span
              className={`absolute h-full w-[1px] rounded-full bg-current transition-transform duration-500 ${
                expanded ? "rotate-45" : "rotate-0"
              }`}
            />
          </span>
        )}
      </button>

      <div
        id="project-tech-list"
        className="grid overflow-hidden transition-[grid-template-rows] duration-500 ease-out"
        style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-2 lowercase opacity-75 sm:text-lg">
            {visibleTech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
