// components/Projects.tsx — section de la page d'accueil
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.slice(0, 2);

  return (
    <section id="projets" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent">
              Projets sélectionnés
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Du concept au{" "}
              <span className="font-serif font-normal italic text-accent">
                lancement
              </span>
            </h2>
          </div>

          <Link
            href="/projets"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Tous les projets
            <LuArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className="aspect-[16/11]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}