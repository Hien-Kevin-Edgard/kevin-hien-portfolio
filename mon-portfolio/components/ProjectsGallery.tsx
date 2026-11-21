

"use client";

import { useState } from "react";
import {
  projectFilters,
  projects,
  type ProjectCategory,
} from "@/lib/projects";
import ProjectCard from "./ProjectCard";

// Alternance large / étroit, comme sur le modèle (7+5 puis 5+7)
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectsGallery() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");

  const list =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex flex-wrap gap-2.5">
          {projectFilters.map((f) => {
            const isActive = f.id === active;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                aria-pressed={isActive}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-transparent bg-accent text-black"
                    : "border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/10"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-muted">
          {pad(list.length)} / {pad(projects.length)} projets
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {list.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            className={`h-[340px] sm:h-[400px] lg:h-[440px] ${spans[i % spans.length]}`}
          />
        ))}
      </div>
    </>
  );
}