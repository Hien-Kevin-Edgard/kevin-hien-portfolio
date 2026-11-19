// components/Projects.tsx

const projects = [
  {
    id: "01",
    tag: "SAAS · DASHBOARD",
    title: "Pulse Analytics",
    year: "2026",
    image: null,
    stats: [
      { value: "12M", label: "Événements / jour" },
      { value: "<80ms", label: "Temps de réponse" },
    ],
    description: "Plateforme d'analytics temps réel pour équipes produit.",
  },
  {
    id: "02",
    tag: "FINTECH · MOBILE",
    title: "WariPay",
    year: "2025",
    image: null,
    stats: [
      { value: "40k+", label: "Utilisateurs" },
      { value: "4.8★", label: "Note store" },
    ],
    description: "Application de paiement mobile pour l'Afrique de l'Ouest.",
  },
];

export default function Projects() {
  return (
    <section id="projets" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium tracking-widest text-accent uppercase mb-3">
              Projets sélectionnés
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
              Du concept au{" "}
              <span className="italic font-serif text-accent">lancement</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10"
          >
            Tous les projets
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative rounded-2xl border border-white/8 bg-card overflow-hidden transition-all duration-300 hover:border-accent/20"
            >
              {/* Mock visual area */}
              <div className="relative aspect-[16/10] bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  {project.id === "01" ? (
                    <div className="w-[85%] rounded-lg border border-white/10 bg-[#0a0a0a] p-3 shadow-2xl">
                      <div className="flex gap-2 mb-3">
                        <div className="h-2 w-16 rounded bg-accent/40" />
                        <div className="h-2 w-10 rounded bg-white/10" />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-2 h-20 rounded bg-gradient-to-r from-accent/20 to-accent/5 border border-accent/10" />
                        <div className="h-20 rounded bg-white/5 border border-white/5" />
                        <div className="h-12 rounded bg-white/5" />
                        <div className="h-12 rounded bg-white/5" />
                        <div className="h-12 rounded bg-accent/10" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-3 items-end">
                      <div className="w-28 h-52 rounded-2xl border border-white/10 bg-[#0a0a0a] p-2 shadow-xl">
                        <div className="h-full rounded-xl bg-gradient-to-b from-accent/15 to-transparent p-2">
                          <div className="h-2 w-12 rounded bg-accent/40 mb-3" />
                          <div className="space-y-1.5">
                            <div className="h-8 rounded bg-white/5" />
                            <div className="h-8 rounded bg-white/5" />
                            <div className="h-8 rounded bg-accent/10" />
                          </div>
                        </div>
                      </div>
                      <div className="w-28 h-56 rounded-2xl border border-white/10 bg-[#0a0a0a] p-2 shadow-xl -mb-2">
                        <div className="h-full rounded-xl bg-gradient-to-b from-accent/20 to-transparent p-2">
                          <div className="flex justify-center mb-3">
                            <div className="h-8 w-8 rounded-full bg-accent/30" />
                          </div>
                          <div className="space-y-1.5">
                            <div className="h-6 rounded bg-white/5" />
                            <div className="h-6 rounded bg-white/5" />
                            <div className="h-10 rounded-lg bg-accent/20 mt-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full border border-white/10 bg-black/50 backdrop-blur px-3 py-1 text-[11px] font-medium tracking-wide text-muted">
                    {project.tag}
                  </span>
                </div>
                <div className="absolute top-4 right-4 text-xs font-mono text-muted">
                  {project.id}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {project.description}
                    </p>
                  </div>
                  <span className="text-xs text-muted font-mono">
                    {project.year}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5"
                    >
                      <span className="text-sm font-semibold text-white">
                        {stat.value}
                      </span>
                      <span className="ml-1.5 text-xs text-muted">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}