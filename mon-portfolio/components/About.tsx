// components/About.tsx

const tools = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Vite",
  "Tailwind",
  "Docker",
  "Go",
  "GraphQL",
  "Redis",
  "Figma",
  "Git",
];

const passions = [
  { label: "Fitness", emoji: "🏋️" },
  { label: "Photographie", emoji: "📷" },
  { label: "Gaming", emoji: "🎮" },
  { label: "Vlog", emoji: "🎬" },
  { label: "Musique", emoji: "🎧" },
  { label: "Football", emoji: "⚽" },
  { label: "Voyage", emoji: "✈️" },
  { label: "Lecture", emoji: "📚" },
];

export default function About() {
  return (
    <section id="parcours" className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium tracking-widest text-accent uppercase mb-3">
            À propos
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            Un aperçu de{" "}
            <span className="italic font-serif text-accent">mon univers</span>
          </h2>
          <p className="mt-4 text-muted max-w-xl mx-auto">
            Qui je suis, ce que je fais, et ce qui m&apos;inspire au quotidien.
          </p>
        </div>

        {/* Skills ticker */}
        <div className="mb-10 overflow-hidden">
          <div className="flex gap-3 flex-wrap justify-center">
            {[
              "Applications web",
              "Design d'interface",
              "API & Back-end",
              "Mobile",
            ].map((item, i) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 text-lg sm:text-xl text-white/80 font-medium"
              >
                {i > 0 && <span className="text-accent">✦</span>}
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          {/* Readings */}
          <div className="rounded-2xl border border-white/8 bg-card p-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-accent">✦</span>
              <h3 className="text-lg font-semibold text-white">Mes lectures</h3>
            </div>
            <p className="text-sm text-muted mb-5">
              Les livres qui façonnent ma façon de penser et de coder.
            </p>
            <div className="flex gap-3 justify-center py-4">
              {[
                { title: "Clean Code", author: "ROBERT C. MARTIN", color: "bg-lime-400" },
                { title: "Atomic Habits", author: "JAMES CLEAR", color: "bg-orange-400" },
                { title: "Pragmatic", author: "THOMAS", color: "bg-stone-200" },
              ].map((book) => (
                <div
                  key={book.title}
                  className={`w-24 h-32 rounded-lg ${book.color} shadow-lg flex flex-col justify-end p-2.5 transform hover:-translate-y-1 transition-transform`}
                >
                  <span className="text-[9px] font-bold text-black/70 uppercase tracking-wider">
                    {book.author}
                  </span>
                  <span className="text-xs font-bold text-black leading-tight mt-0.5">
                    {book.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Toolbox */}
          <div className="rounded-2xl border border-white/8 bg-card p-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-accent">✦</span>
              <h3 className="text-lg font-semibold text-white">
                Ma boîte à outils
              </h3>
            </div>
            <p className="text-sm text-muted mb-5">
              Les technologies que j&apos;utilise pour créer des expériences
              numériques d&apos;exception.
            </p>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-white/90"
                >
                  {tool}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between text-xs text-muted">
              <span>14 technologies maîtrisées</span>
              <span>
                En apprentissage →{" "}
                <span className="text-accent">Rust · WebAssembly</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Passions */}
          <div className="rounded-2xl border border-white/8 bg-card p-6">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-accent">✦</span>
                <h3 className="text-lg font-semibold text-white">
                  Au-delà du code
                </h3>
              </div>
              <span className="text-xs text-muted border border-white/10 rounded-full px-2.5 py-1">
                GLISSE-LES →
              </span>
            </div>
            <p className="text-sm text-muted mb-5">
              Mes passions et loisirs en dehors de l&apos;écran.
            </p>
            <div className="flex flex-wrap gap-2">
              {passions.map((p) => (
                <span
                  key={p.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/20 px-3.5 py-1.5 text-sm text-accent"
                >
                  {p.label} <span>{p.emoji}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Location + Activity */}
          <div className="grid gap-5">
            <div className="rounded-2xl border border-white/8 bg-card p-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-accent/20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-accent/30" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-accent/40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent" />
              </div>
              <div className="relative">
                <div className="flex justify-between text-xs text-muted mb-8">
                  <span>5.36° N · 4.01° W</span>
                  <span>GMT+0</span>
                </div>
                <p className="text-xs tracking-widest text-accent uppercase mb-1">
                  Basé à
                </p>
                <h3 className="text-3xl font-serif italic text-white">
                  Abidjan
                </h3>
                <p className="text-sm text-muted mt-1">Côte d&apos;Ivoire</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/8 bg-card p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-accent">✦</span>
                  <h3 className="text-base font-semibold text-white">
                    Toujours en train de coder
                  </h3>
                </div>
                <p className="text-xs text-muted">
                  Une année de commits, de PR et de café.
                </p>
              </div>
              <div className="text-3xl font-semibold text-accent">1284</div>
            </div>
          </div>
        </div>

        {/* Currently section */}
        <div className="mt-5 grid sm:grid-cols-3 gap-4">
          {[
            { label: "CONSTRUIT", value: "Une plateforme d'IA pour PME" },
            { label: "APPREND", value: "Rust & WebAssembly" },
            { label: "ÉCOUTE", value: "Afrobeats & lo-fi" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/8 bg-card px-5 py-4 flex items-center gap-4"
            >
              <div className="text-[10px] tracking-widest text-muted uppercase w-20 shrink-0">
                {item.label}
              </div>
              <div className="text-sm text-white font-medium">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}