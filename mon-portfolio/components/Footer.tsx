export default function Footer() {
  return (
    <footer id="contact" className="relative pt-24 pb-8 overflow-hidden">
      {/* Big name background */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 text-center select-none overflow-hidden"
        aria-hidden
      >
        <span className="text-[12vw] sm:text-[10vw] font-bold tracking-tighter text-white/[0.03] leading-none whitespace-nowrap">
          KEVIN HIEN
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Services strip */}
        <div className="mb-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Applications web",
              desc: "Des produits SaaS rapides, robustes et pensés pour grandir.",
            },
            {
              title: "Mobile",
              desc: "Apps iOS & Android en React Native, fluides et hors-ligne.",
            },
            {
              title: "API & Back-end",
              desc: "Architectures scalables, sécurisées et bien documentées.",
            },
            {
              title: "Conseil technique",
              desc: "Audit, choix de stack et accompagnement d'équipes.",
            },
          ].map((s) => (
            <a
              key={s.title}
              href="#contact"
              className="group rounded-2xl border border-white/8 bg-card p-5 transition-all hover:border-accent/25"
            >
              <h4 className="font-semibold text-white">{s.title}</h4>
              <p className="mt-2 text-sm text-muted leading-relaxed">{s.desc}</p>
              <div className="mt-4 flex justify-end">
                <span className="text-muted group-hover:text-accent transition-colors">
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
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Contact CTA + links */}
        <div className="grid md:grid-cols-3 gap-12 border-t border-white/5 pt-16">
          {/* Left - CTA */}
          <div>
            <p className="text-xs tracking-widest text-accent uppercase mb-3">
              Une idée en tête ?
            </p>
            <a
              href="mailto:contact@kevinhien.dev"
              className="group inline-flex items-center gap-3 text-3xl sm:text-4xl font-semibold text-white hover:text-accent transition-colors"
            >
              Parlons-en
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-transform group-hover:scale-110">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </a>
            <a
              href="mailto:contact@kevinhien.dev"
              className="mt-3 block text-sm text-muted hover:text-white transition-colors"
            >
              contact@kevinhien.dev
            </a>
          </div>

          {/* Pages */}
          <div>
            <p className="text-xs tracking-widest text-muted uppercase mb-4">
              Pages
            </p>
            <ul className="space-y-2.5">
              {["Accueil", "Parcours", "Projets", "Contact"].map((page) => (
                <li key={page}>
                  <a
                    href={`#${page.toLowerCase() === "accueil" ? "accueil" : page.toLowerCase()}`}
                    className="text-sm text-white/80 hover:text-accent transition-colors"
                  >
                    {page}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Réseaux */}
          <div>
            <p className="text-xs tracking-widest text-muted uppercase mb-4">
              Réseaux
            </p>
            <ul className="space-y-2.5">
              {[
                { label: "GitHub", href: "https://github.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "X / Twitter", href: "https://x.com" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                    <svg
                      width="12"
                      height="12"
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
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted">
          <p>Tous droits réservés.</p>
          <p>
            Conçu & développé à Abidjan{" "}
            <span className="text-accent">+</span>
          </p>
        </div>
      </div>
    </footer>
  );
}