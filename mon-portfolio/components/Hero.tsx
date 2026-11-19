// components/Hero.tsx

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen pt-24 pb-16 radial-glow grid-bg overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Status badge */}
        <div className="mb-10 flex justify-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Disponible pour de nouveaux projets
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-white leading-[1.1]">
              Je construis
              <br />
              des produits{" "}
              <span className="italic font-serif text-accent">qui</span>
              <br />
              <span className="italic font-serif text-accent">comptent.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base sm:text-lg text-muted leading-relaxed">
              Moi c&apos;est Kevin Hien, développeur full-stack à Abidjan. Je
              transforme des idées ambitieuses en applications rapides,
              élégantes et fiables.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-accent-dim hover:shadow-[0_0_24px_rgba(163,230,53,0.4)]"
              >
                Voir mes projets
                <svg
                  width="14"
                  height="14"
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
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-white/10"
              >
                Me contacter
              </a>
            </div>
          </div>

          {/* Right - Code card */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-2xl overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                  <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
                </div>
                <span className="ml-2 text-xs text-muted font-mono">
                  kevin.ts
                </span>
              </div>

              {/* Code content */}
              <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-[#c678dd]">const</span>{" "}
                  <span className="text-[#e5c07b]">kevin</span>{" "}
                  <span className="text-white">=</span>{" "}
                  <span className="text-white">{"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#e06c75]">role</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-[#98c379]">
                    &quot;Full-Stack Developer&quot;
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#e06c75]">base</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-[#98c379]">
                    &quot;Abidjan, CI&quot;
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#e06c75]">stack</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-white">[</span>
                  <span className="text-[#98c379]">&quot;TS&quot;</span>
                  <span className="text-white">,</span>{" "}
                  <span className="text-[#98c379]">&quot;React&quot;</span>
                  <span className="text-white">,</span>{" "}
                  <span className="text-[#98c379]">&quot;Node&quot;</span>
                  <span className="text-white">,</span>{" "}
                  <span className="text-[#98c379]">&quot;Go&quot;</span>
                  <span className="text-white">],</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#e06c75]">experience</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-[#d19a66]">5</span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#e06c75]">ship</span>
                  <span className="text-white">:</span>{" "}
                  <span className="text-white">()</span>{" "}
                  <span className="text-[#c678dd]">=&gt;</span>{" "}
                  <span className="text-[#98c379]">
                    &quot;⚡ qualité&quot;
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  <span className="text-white">{"}"};</span>
                  {"\n\n"}
                  <span className="text-[#5c6370]">
                    {"// prêt pour votre prochain projet"}
                  </span>
                  {"\n"}
                  <span className="text-[#e5c07b]">kevin</span>
                  <span className="text-white">.</span>
                  <span className="text-[#61afef]">ship</span>
                  <span className="text-white">();</span>
                  <span className="inline-block w-2 h-4 bg-accent ml-0.5 animate-pulse align-middle" />
                </code>
              </pre>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-2 sm:right-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#0d0d0d] px-4 py-2 text-sm shadow-xl">
              <span className="text-accent">✦</span>
              <span className="text-white font-medium">40+ projets</span>
              <span className="text-muted text-xs">livrés avec soin</span>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 sm:mt-28 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: "5+", label: "Années d'expérience" },
            { value: "40+", label: "Projets livrés" },
            { value: "25", label: "Clients satisfaits" },
            { value: "∞", label: "Tasses de café" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-6 text-center sm:text-left"
            >
              <div className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}