// app/projets.page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import ProjectsGallery from "../../components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projets — Kevin Hien",
  description:
    "Une sélection de travaux récents, du design d'interface à l'infrastructure.",
};

export default function ProjetsPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Fond : grille + halo vert */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 20%, #000, transparent 80%)",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 20%, #000, transparent 80%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 40% 25%, rgba(190,242,60,0.14), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-36 sm:px-6 sm:pt-44 lg:px-8">
        {/* En-tête */}
        <p className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent">
          Projets
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
          Des idées devenues{" "}
          <span className="font-serif font-normal italic text-accent">
            produits
          </span>
          .
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Une sélection de travaux récents, du design d&apos;interface à
          l&apos;infrastructure.
        </p>

        {/* Filtres + galerie */}
        <div className="mt-16">
          <ProjectsGallery />
        </div>

        {/* Appel à l'action */}
        <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-dashed border-white/15 px-8 py-10 sm:flex-row sm:items-center sm:px-12">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Votre projet pourrait être le prochain.
            </h2>
            <p className="mt-2 text-muted">
              Racontez-moi votre idée, je vous réponds sous 24h.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-lime-300 to-lime-400 px-7 py-4 font-semibold text-black shadow-[0_10px_30px_-8px_rgba(190,242,60,0.6)] transition-transform hover:-translate-y-0.5"
          >
            Me contacter
            <LuArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </main>
  );
}