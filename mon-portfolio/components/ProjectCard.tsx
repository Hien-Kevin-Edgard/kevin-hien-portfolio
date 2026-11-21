

import Link from "next/link";
import { LuArrowUpRight, LuStar } from "react-icons/lu";
import type { Project } from "@/lib/projects";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      href={`/projets/${project.slug}`}
      className={`group relative block min-h-[280px] overflow-hidden rounded-[28px] border border-white/10 bg-card transition-colors duration-300 hover:border-accent/30 ${className}`}
    >
      {/* Image : sombre au repos, elle s'allume et se rapproche au survol */}
      <div className="absolute inset-0 brightness-[.7] transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-110">
        <ProjectVisual
          visual={project.visual}
          image={project.image}
          alt={project.title}
        />
      </div>

      <span className="absolute right-6 top-5 font-mono text-xs text-white/50">
        {project.index}
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
        {/* Plaque du titre */}
        <div className="rounded-2xl border border-white/10 bg-black/50 px-5 py-4 backdrop-blur-md">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {project.tag}
          </p>
          <h3 className="mt-1.5 flex items-center gap-2 text-2xl font-semibold text-white">
            {project.title}
            {project.award && (
              <span
                className="inline-flex text-orange-400 [&>svg]:fill-current"
                title={project.award}
              >
                <LuStar size={18} />
              </span>
            )}
          </h3>
        </div>

        {/* Technos + flèche : visibles au survol */}
        <div className="flex translate-y-2 items-center gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="hidden justify-end gap-1.5 sm:flex">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white/80 backdrop-blur"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-black">
            <LuArrowUpRight size={20} />
          </span>
        </div>
      </div>
    </Link>
  );
}