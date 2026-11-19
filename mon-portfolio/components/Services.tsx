// components/Services.tsx

const services = [
  {
    id: "01",
    title: "Applications web",
    description:
      "Des produits SaaS rapides, robustes et pensés pour grandir.",
  },
  {
    id: "02",
    title: "Mobile",
    description:
      "Apps iOS & Android en React Native, fluides et hors-ligne.",
  },
  {
    id: "03",
    title: "API & Back-end",
    description:
      "Architectures scalables, sécurisées et bien documentées.",
  },
  {
    id: "04",
    title: "Conseil technique",
    description:
      "Audit, choix de stack et accompagnement d'équipes.",
  },
];

export default function Services() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sm font-medium tracking-widest text-accent uppercase mb-3">
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            Ce que je peux{" "}
            <span className="italic font-serif text-accent">faire pour</span>
            <br />
            <span className="italic font-serif text-accent">vous</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <a
              key={service.id}
              href="#contact"
              className="group relative rounded-2xl border border-white/8 bg-card p-6 transition-all duration-300 hover:border-accent/30 hover:bg-white/[0.03]"
            >
              <span className="text-xs font-mono text-accent/70">
                {service.id}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex justify-end">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted transition-all group-hover:border-accent/40 group-hover:text-accent group-hover:bg-accent/10">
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
      </div>
    </section>
  );
}