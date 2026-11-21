// app/projets/[slug]/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuCheck,
  LuStar,
  LuX,
} from "react-icons/lu";
import ProjectKeyNav from "@/components/ProjectKeyNav";
import ProjectVisual from "@/components/ProjectVisual";
import { getProject, projects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: `${project.title} — Kevin Hien`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="relative">
      <ProjectKeyNav prev={prev.slug} next={next.slug} />

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <article className="relative overflow-hidden rounded-[32px] border border-white/10 bg-card p-6 sm:p-10 lg:p-12">
          {/* Halo vert */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 85% 0%, rgba(190,242,60,0.13), transparent 70%)",
            }}
          />

          {/* Fermer */}
          <Link
            href="/projets"
            aria-label="Fermer"
            className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LuX size={18} />
          </Link>

          {/* ------------------------------ En-tête ------------------------------ */}
          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                {project.tag}
              </p>
              <h1 className="mt-5 text-5xl font-semibold leading-[1] tracking-tight text-white sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-lime-300 to-lime-400 px-6 py-3.5 font-semibold text-black shadow-[0_10px_30px_-10px_rgba(190,242,60,0.6)] transition-transform hover:-translate-y-0.5"
                  >
                    Voir le projet
                    <LuArrowUpRight size={16} />
                  </a>
                )}
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    <FaGithub size={16} />
                    Code
                  </a>
                )}
              </div>

              {project.award && (
                <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-orange-400/40 bg-orange-400/5 px-5 py-2.5 text-sm text-orange-300">
                  <LuStar size={16} />
                  {project.award}
                </div>
              )}

              <dl className="mt-8 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10">
                {[
                  { label: "Rôle", value: project.role },
                  { label: "Durée", value: project.duration },
                  { label: "Année", value: project.year },
                ].map((item) => (
                  <div key={item.label} className="px-5 py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-white">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-accent/10 px-3.5 py-1.5 font-mono text-xs text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Fenêtre de navigateur + chiffres clés */}
            <div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  <span className="h-3 w-3 rounded-full bg-lime-500" />
                  <span className="ml-3 font-mono text-xs text-muted">
                    {project.url}
                  </span>
                </div>
                <div className="relative aspect-[16/10]">
                  <ProjectVisual
                    visual={project.visual}
                    image={project.image}
                    alt={project.title}
                    compact
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                  >
                    <p className="text-4xl font-semibold tracking-tight text-accent">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative my-12 h-px bg-white/10" />

          {/* --------------------- Défi · Solution · Résultat --------------------- */}
          <div className="relative grid gap-10 md:grid-cols-3">
            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                01 · Le défi
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-white/85">
                {project.challenge}
              </p>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                02 · La solution
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-white/85">
                {project.solution}
              </p>
              <ul className="mt-6 space-y-4">
                {project.solutionPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-0.5 inline-flex shrink-0 text-accent">
                      <LuCheck size={16} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                03 · Le résultat
              </h2>
              <blockquote className="mt-6 font-serif text-2xl italic leading-snug text-white/90">
                « {project.result} »
              </blockquote>
            </section>
          </div>
        </article>

        {/* --------------------------- Précédent / Suivant --------------------------- */}
        <nav className="mt-5 grid gap-5 md:grid-cols-2" aria-label="Autres projets">
          <Link
            href={`/projets/${prev.slug}`}
            className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-card px-6 py-5 transition-colors hover:border-accent/30"
          >
            <span className="text-white/60 transition-transform group-hover:-translate-x-1">
              <LuArrowLeft size={20} />
            </span>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Précédent
              </span>
              <span className="mt-1 block text-lg font-semibold text-white">
                {prev.title}
              </span>
            </span>
          </Link>

          <Link
            href={`/projets/${next.slug}`}
            className="group flex items-center justify-end gap-5 rounded-2xl border border-white/10 bg-card px-6 py-5 text-right transition-colors hover:border-accent/30"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Suivant
              </span>
              <span className="mt-1 block text-lg font-semibold text-white">
                {next.title}
              </span>
            </span>
            <span className="text-white/60 transition-transform group-hover:translate-x-1">
              <LuArrowRight size={20} />
            </span>
          </Link>
        </nav>

        <p className="mt-5 text-center font-mono text-[11px] text-muted">
          Astuce : ← → pour naviguer, Échap pour fermer
        </p>
      </div>
    </main>
  );
}