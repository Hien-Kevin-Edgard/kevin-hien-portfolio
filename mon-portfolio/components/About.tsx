"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiFigma,
  SiFirefox,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiHtml5,
  SiJson,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNpm,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import {
  FaArrowRight,
  FaBasketball,
  FaBookOpen,
  FaCamera,
  FaClapperboard,
  FaDatabase,
  FaDumbbell,
  FaFutbol,
  FaGamepad,
  FaHeadphones,
  FaPlane,
} from "react-icons/fa6";
import { LuSparkle } from "react-icons/lu";
import { VscVscode } from "react-icons/vsc";

/* -------------------------------------------------------------------------- */
/*  Données                                                                    */
/* -------------------------------------------------------------------------- */

/** Canva n'existe plus dans react-icons/si selon la version : mini SVG local. */
const CanvaIcon: IconType = ({ size = "1em", color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill={color} />
    <path
      d="M15.6 9.1a4.3 4.3 0 1 0 0 5.8"
      fill="none"
      stroke="#0b0b0b"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

/** Photoshop n'est plus fourni par react-icons selon la version : mini SVG local. */
const PhotoshopIcon: IconType = ({ size = "1em", color = "currentColor" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <rect
      x="2"
      y="2"
      width="20"
      height="20"
      rx="4.5"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
    />
    <text
      x="12"
      y="16"
      textAnchor="middle"
      fontSize="10.5"
      fontWeight="700"
      fontFamily="system-ui, sans-serif"
      fill={color}
    >
      Ps
    </text>
  </svg>
);

type Tool = { name: string; Icon: IconType; color?: string };

const toolsRowA: Tool[] = [
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Vite", Icon: SiVite, color: "#646CFF" },
  { name: "Vue.js", Icon: SiVuedotjs, color: "#4FC08D" },
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
  { name: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
];

const toolsRowB: Tool[] = [
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
  { name: "Prisma", Icon: SiPrisma, color: "#E2E8F0" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "SQL", Icon: FaDatabase, color: "#F29111" },
  { name: "Vercel", Icon: SiVercel, color: "#FFFFFF" },
  { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
  { name: "Chrome", Icon: SiGooglechrome, color: "#4285F4" },
  { name: "Firefox", Icon: SiFirefox, color: "#FF7139" },
  { name: "npm", Icon: SiNpm, color: "#CB3837" },
  { name: "Canva", Icon: CanvaIcon, color: "#00C4CC" },
  { name: "CSS3", Icon: SiCss, color: "#1572B6" },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "Photoshop", Icon: PhotoshopIcon, color: "#31A8FF" },
  { name: "JSON", Icon: SiJson, color: "#FFFFFF" },
];

const books = [
  {
    title: "Clean Code",
    subtitle: "A handbook of agile software craftsmanship",
    author: "Robert C. Martin",
    cover: "linear-gradient(135deg,#d8ff52 0%,#a6e31a 100%)",
    spine: "#6f9f0e",
    pages: "#f1ecdc",
    ink: "rgba(0,0,0,.8)",
    z: 1,
    rest: "translateX(-50%) translateX(-50px) rotate(-3deg)",
    hover: "translateX(-50%) translateX(-124px) rotate(-11deg)",
  },
  {
    title: "Pragmatic Programmer",
    subtitle: "From journeyman to master",
    author: "Hunt & Thomas",
    cover: "linear-gradient(135deg,#fcfaf2 0%,#e6e0cc 100%)",
    spine: "#b9b093",
    pages: "#d9d2bb",
    ink: "rgba(0,0,0,.85)",
    z: 2,
    rest: "translateX(-50%) translateX(50px) rotate(3deg)",
    hover: "translateX(-50%) translateX(124px) rotate(9deg)",
  },
  {
    title: "Atomic Habits",
    subtitle: "Tiny changes, remarkable results",
    author: "James Clear",
    cover: "linear-gradient(135deg,#ffa24d 0%,#f27430 100%)",
    spine: "#b84c14",
    pages: "#f1ecdc",
    ink: "rgba(0,0,0,.85)",
    z: 3,
    rest: "translateX(-50%) rotate(0deg)",
    hover: "translateX(-50%) translateY(-10px) rotate(0deg)",
  },
];

// x / y en % du conteneur
const passions = [
  { label: "Fitness", icon: FaDumbbell, x: 4, y: 8 },
  { label: "Photographie", icon: FaCamera, x: 40, y: 4 },
  { label: "Gaming", icon: FaGamepad, x: 72, y: 8 },
  { label: "Vlog", icon: FaClapperboard, x: 14, y: 42 },
  { label: "Musique", icon: FaHeadphones, x: 50, y: 36 },
  { label: "Football", icon: FaFutbol, x: 70, y: 60 },
  { label: "Voyage", icon: FaPlane, x: 6, y: 72 },
  { label: "Lecture", icon: FaBookOpen, x: 38, y: 70 },
  { label: "Basketball", icon: FaBasketball, x: 76, y: 35 },
];

const currently = [
  { label: "Construit", value: "Une plateforme d'IA pour PME" },
  { label: "Apprend", value: "Rust & WebAssembly" },
  { label: "Écoute", value: "Afrobeats & lo-fi" },
];

/* -------------------------------------------------------------------------- */
/*  Utilitaires                                                                */
/* -------------------------------------------------------------------------- */

// Aléatoire déterministe (évite les différences serveur / client)
function seeded(i: number) {
  const x = Math.sin(i * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const COLS = 36;
const ROWS = 7;
const heatmap = Array.from({ length: COLS * ROWS }, (_, i) => {
  const r = seeded(i + 7);
  if (r < 0.22) return 0;
  if (r < 0.5) return 1;
  if (r < 0.76) return 2;
  if (r < 0.92) return 3;
  return 4;
});

const heatColors = [
  "bg-white/[0.04]",
  "bg-accent/20",
  "bg-accent/40",
  "bg-accent/65",
  "bg-accent",
];

function useAbidjanClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("fr-FR", {
          timeZone: "Africa/Abidjan",
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* -------------------------------------------------------------------------- */
/*  Sous-composants                                                            */
/* -------------------------------------------------------------------------- */

function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="inline-flex text-accent [&>svg]:fill-current">
        <LuSparkle size={20} />
      </span>
      <h3 className="text-xl font-semibold text-white tracking-tight">
        {children}
      </h3>
    </div>
  );
}

function ToolPill({ name, Icon, color }: Tool) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[15px] font-medium text-white/90">
      <Icon size={18} color={color ?? "rgba(255,255,255,0.6)"} />
      {name}
    </span>
  );
}

function MarqueeRow({
  tools,
  reverse = false,
}: {
  tools: Tool[];
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-3 ${
          reverse ? "about-marquee-right" : "about-marquee-left"
        }`}
        style={{ animationDuration: `${tools.length * 4.5}s` }}
      >
        {[...tools, ...tools].map((t, i) => (
          <ToolPill key={`${t.name}-${i}`} {...t} />
        ))}
      </div>
    </div>
  );
}

/** Pastille que l'on peut attraper et glisser dans son conteneur. */
function FloatingChip({
  label,
  icon: Icon,
  x,
  y,
  index,
}: {
  label: string;
  icon: IconType;
  x: number;
  y: number;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ dx: 0, dy: 0 });
  const [dragging, setDragging] = useState(false);
  const start = useRef({ px: 0, py: 0, dx: 0, dy: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = {
      px: e.clientX,
      py: e.clientY,
      dx: offset.dx,
      dy: offset.dy,
    };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !ref.current) return;
    const parent = ref.current.parentElement!.getBoundingClientRect();
    const self = ref.current.getBoundingClientRect();

    let dx = start.current.dx + (e.clientX - start.current.px);
    let dy = start.current.dy + (e.clientY - start.current.py);

    // Position naturelle de la pastille (sans décalage)
    const baseLeft = self.left - offset.dx;
    const baseTop = self.top - offset.dy;

    dx = Math.min(Math.max(dx, parent.left - baseLeft), parent.right - self.width - baseLeft);
    dy = Math.min(Math.max(dy, parent.top - baseTop), parent.bottom - self.height - baseTop);

    setOffset({ dx, dy });
  };

  const endDrag = () => setDragging(false);

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="absolute select-none touch-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(${offset.dx}px, ${offset.dy}px) scale(${
          dragging ? 1.08 : 1
        })`,
        transition: dragging ? "none" : "transform 0.25s ease",
        cursor: dragging ? "grabbing" : "grab",
        zIndex: dragging ? 20 : 1,
      }}
    >
      <div
        className="about-float inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-lime-300 to-lime-400 px-5 py-2.5 text-[15px] font-semibold text-black shadow-[0_6px_20px_-6px_rgba(190,242,60,0.55)]"
        style={{ animationDelay: `${index * -0.9}s` }}
      >
        {label} <Icon size={15} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section principale                                                         */
/* -------------------------------------------------------------------------- */

/** Un vrai livre : dos relié, reflet, tranche de pages visible. */
function Book({ b }: { b: (typeof books)[number] }) {
  return (
    <div
      className="about-book absolute bottom-[-34px] left-1/2 h-64 w-44"
      style={
        {
          "--rt": b.rest,
          "--hv": b.hover,
          zIndex: b.z,
          transformOrigin: "bottom center",
        } as React.CSSProperties
      }
    >
      {/* Tranche des pages */}
      <div
        className="absolute inset-y-[5px] -right-[6px] w-[10px] rounded-r-[6px]"
        style={{
          background: `repeating-linear-gradient(to bottom, ${b.pages} 0 1.5px, rgba(0,0,0,.16) 1.5px 2.5px)`,
          boxShadow: "inset 2px 0 3px rgba(0,0,0,.3)",
        }}
      />

      {/* Couverture */}
      <div
        className="relative h-full w-full overflow-hidden rounded-l-[5px] rounded-r-[10px] shadow-[0_18px_30px_-10px_rgba(0,0,0,0.75)]"
        style={{ background: b.cover }}
      >
        {/* Dos + charnière */}
        <div
          className="absolute inset-y-0 left-0 w-[20px]"
          style={{
            background: `linear-gradient(to right, ${b.spine}, transparent)`,
            opacity: 0.85,
          }}
        />
        <div className="absolute inset-y-0 left-[20px] w-px bg-black/30" />
        <div className="absolute inset-y-0 left-[21px] w-px bg-white/40" />

        {/* Reflet de la couverture */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(255,255,255,.3) 0%, transparent 38%, transparent 68%, rgba(0,0,0,.16) 100%)",
          }}
        />

        {/* Contenu */}
        <div
          className="relative flex h-full flex-col justify-between pb-14 pl-9 pr-4 pt-5"
          style={{ color: b.ink }}
        >
          <div>
            <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.15em] opacity-80">
              {b.author}
            </span>
            <span
              className="mt-2.5 block h-px w-9"
              style={{ background: b.ink, opacity: 0.45 }}
            />
          </div>
          <div>
            <span className="block font-serif text-[28px] italic leading-[0.95]">
              {b.title}
            </span>
            <span className="mt-2 block text-[9px] leading-tight opacity-60">
              {b.subtitle}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Carte (tuiles) ----------------------------- */

const MAP_ZOOM = 6;
const MAP_SIZE = 960;
const ABIDJAN = { lat: 5.36, lon: -4.01 };

function lonLatToPx(lon: number, lat: number, z: number) {
  const scale = 256 * 2 ** z;
  const x = ((lon + 180) / 360) * scale;
  const sin = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale;
  return { x, y };
}

/** Fond de carte réel (Afrique de l'Ouest, golfe de Guinée) centré sur Abidjan. */
function AbidjanMap() {
  const { x, y } = lonLatToPx(ABIDJAN.lon, ABIDJAN.lat, MAP_ZOOM);
  const half = MAP_SIZE / 2;
  const maxTile = 2 ** MAP_ZOOM;
  const tiles: React.ReactNode[] = [];

  for (let ty = Math.floor((y - half) / 256); ty <= Math.floor((y + half) / 256); ty++) {
    if (ty < 0 || ty >= maxTile) continue;
    for (let tx = Math.floor((x - half) / 256); tx <= Math.floor((x + half) / 256); tx++) {
      const wx = ((tx % maxTile) + maxTile) % maxTile;
      tiles.push(
        <img
          key={`${tx}-${ty}`}
          src={`https://${"abcd"[(tx + ty) & 3]}.basemaps.cartocdn.com/dark_all/${MAP_ZOOM}/${wx}/${ty}@2x.png`}
          alt=""
          draggable={false}
          className="absolute max-w-none select-none"
          style={{
            width: 256,
            height: 256,
            left: tx * 256 - x + half,
            top: ty * 256 - y + half,
          }}
        />
      );
    }
  }

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[45%]"
      style={{
        width: MAP_SIZE,
        height: MAP_SIZE,
        marginLeft: -half,
        marginTop: -half,
      }}
    >
      {tiles}
    </div>
  );
}

export default function About() {
  const time = useAbidjanClock();

  const card =
    "relative rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] bg-card overflow-hidden";

  return (
    <section id="parcours" className="relative py-24 sm:py-32">
      {/* Animations locales (aucune dépendance supplémentaire) */}
      <style>{`
        @keyframes about-marquee-left  { from { transform: translateX(0) }    to { transform: translateX(-50%) } }
        @keyframes about-marquee-right { from { transform: translateX(-50%) } to { transform: translateX(0) } }
        @keyframes about-float {
          0%, 100% { transform: translateY(0) }
          50%      { transform: translateY(-6px) }
        }
        @keyframes about-ping {
          0%   { transform: scale(1);   opacity: .5 }
          100% { transform: scale(2.4); opacity: 0 }
        }
        .about-marquee-left  { animation: about-marquee-left 32s linear infinite }
        .about-marquee-right { animation: about-marquee-right 36s linear infinite }
        .about-float         { animation: about-float 5s ease-in-out infinite }
        .about-ping          { animation: about-ping 2.4s ease-out infinite }
        .about-fade-x {
          -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
                  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }
        .about-book {
          transform: var(--rt);
          transition: transform .7s cubic-bezier(.34, 1.45, .5, 1);
          will-change: transform;
        }
        .about-lectures:hover .about-book,
        .about-lectures:focus-within .about-book {
          transform: var(--hv);
        }
        .about-dots {
          background-image: radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px);
          background-size: 24px 24px;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-marquee-left, .about-marquee-right, .about-float, .about-ping { animation: none }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="mb-16 text-center">
          <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.3em] text-accent">
            À propos
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Un aperçu de{" "}
            <span className="font-serif italic font-normal text-accent">
              mon univers
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Qui je suis, ce que je fais, et ce qui m&apos;inspire au quotidien.
          </p>
        </div>

        <div className="mx-auto max-w-[1100px] space-y-6">
          {/* ---------------------------- Ligne 1 ---------------------------- */}
          <div className="grid gap-6 lg:grid-cols-[1fr_2.05fr]">
            {/* Lectures */}
            <div className={`${card} about-lectures flex min-h-[360px] flex-col pt-8`}>
              <div className="px-8">
                <CardTitle>Mes lectures</CardTitle>
                <p className="mt-4 text-[15px] leading-relaxed text-muted">
                  Les livres qui façonnent ma façon de penser et de coder.
                </p>
              </div>

              <div className="relative mt-auto h-52">
                {books.map((b) => (
                  <Book key={b.title} b={b} />
                ))}
              </div>
            </div>

            {/* Boîte à outils */}
            <div className={`${card} flex min-h-[360px] flex-col p-8`}>
              <CardTitle>Ma boîte à outils</CardTitle>
              <p className="mt-4 text-[15px] text-muted">
                Les technologies que j&apos;utilise pour créer des expériences
                numériques d&apos;exception.
              </p>

              <div className="about-fade-x mt-8 space-y-3">
                <MarqueeRow tools={toolsRowA} />
                <MarqueeRow tools={toolsRowB} reverse />
              </div>

              <div className="mt-auto flex items-center justify-between pt-6 font-mono text-xs text-muted">
                <span>
                  <span className="text-accent">
                    {toolsRowA.length + toolsRowB.length}
                  </span>{" "}
                  technologies maîtrisées
                </span>
                <span>
                  En apprentissage{" "}
                  <span className="inline-flex align-middle">
                    <FaArrowRight size={10} />
                  </span>{" "}
                  <span className="text-white">Rust · WebAssembly</span>
                </span>
              </div>
            </div>
          </div>

          {/* ---------------------------- Ligne 2 ---------------------------- */}
          <div className="grid gap-6 lg:grid-cols-[1.42fr_1fr]">
            {/* Au-delà du code */}
            <div className={`${card} min-h-[380px] p-8`}>
              <div className="flex items-start justify-between">
                <CardTitle>Au-delà du code</CardTitle>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Glisse-les{" "}
                  <span className="inline-flex [&>svg]:fill-current">
                    <LuSparkle size={12} />
                  </span>
                </span>
              </div>
              <p className="mt-4 text-[15px] text-muted">
                Mes passions et loisirs en dehors de l&apos;écran.
              </p>

              <div className="about-dots relative mt-6 h-[220px]">
                {passions.map((p, i) => (
                  <FloatingChip key={p.label} {...p} index={i} />
                ))}
              </div>
            </div>

            {/* Localisation */}
            <div className={`${card} min-h-[380px]`}>
              <AbidjanMap />

              {/* Voiles pour la lisibilité */}
              <div className="pointer-events-none absolute inset-0 bg-accent/[0.04]" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-card/90 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-card via-card/60 to-transparent" />

              {/* Repère sur Abidjan */}
              <div className="pointer-events-none absolute left-1/2 top-[45%] h-0 w-0">
                <div className="absolute left-0 top-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60 bg-accent/10" />
                <div className="about-ping absolute left-0 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/50" />
                <div className="absolute left-0 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black/60 bg-accent shadow-[0_0_24px_6px_rgba(190,242,60,0.5)]" />
              </div>

              <div className="relative flex h-full min-h-[380px] flex-col justify-between p-8">
                <div className="flex justify-between font-mono text-[11px] tracking-[0.15em] text-white/70">
                  <span>5.36° N · 4.01° W</span>
                  <span>GMT+0</span>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="mb-1 font-mono text-xs uppercase tracking-[0.25em] text-accent">
                      Basé à
                    </p>
                    <h3 className="font-serif text-6xl italic leading-none text-white">
                      Abidjan
                    </h3>
                    <p className="mt-3 text-[15px] text-white/70">
                      Côte d&apos;Ivoire
                    </p>
                  </div>
                  <span className="font-mono text-base tabular-nums text-white">
                    {time}
                  </span>
                </div>
              </div>

              <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] text-white/35">
                © OpenStreetMap contributors © CARTO
              </span>
            </div>
          </div>

          {/* ---------------------------- Ligne 3 ---------------------------- */}
          <div className="grid gap-6 lg:grid-cols-[1fr_1.42fr]">
            {/* En ce moment */}
            <div className={`${card} flex min-h-[300px] flex-col p-8`}>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 70% 0%, rgba(190,242,60,0.14), transparent 70%)",
                }}
              />
              <div className="relative flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="about-ping absolute inline-flex h-full w-full rounded-full bg-accent/60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  En ce moment
                </span>
              </div>

              <div className="relative mt-auto">
                {currently.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between border-b border-white/10 py-4 last:border-b-0"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {item.label}
                    </span>
                    <span className="text-[17px] font-medium text-white">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activité de code */}
            <div className={`${card} flex min-h-[300px] flex-col p-8`}>
              <div className="flex items-start justify-between">
                <CardTitle>Toujours en train de coder</CardTitle>
                <span className="text-4xl font-semibold tracking-tight text-accent">
                  1 284
                </span>
              </div>
              <p className="-mt-2 text-[15px] text-muted">
                Une année de commits, de PR et de café.
              </p>

              <div className="about-fade-x mt-8">
                <div
                  className="grid gap-[5px]"
                  style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
                >
                  {heatmap.map((level, i) => (
                    <span
                      key={i}
                      className={`aspect-square rounded-[3px] ${heatColors[level]}`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-auto flex items-center justify-end gap-2 pt-5 font-mono text-[11px] text-muted">
                <span>Moins</span>
                {heatColors.map((c, i) => (
                  <span key={i} className={`h-3 w-3 rounded-[3px] ${c}`} />
                ))}
                <span>Plus</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}