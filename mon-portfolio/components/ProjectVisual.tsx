import type { Project } from "@/lib/projects";

type Props = {
  visual: Project["visual"];
  image?: string;
  alt: string;
  /** Dans la fenêtre de la page de détail : pas de marge basse réservée au titre */
  compact?: boolean;
};

const bars = [10, 16, 12, 22, 14, 26, 18, 30, 20, 24, 16, 28, 22, 32, 18, 26, 20, 30];

function Dashboard({ cls }: { cls: string }) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" className={cls} aria-hidden="true">
      <defs>
        <linearGradient id="pd-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity=".45" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pd-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3b37" />
          <stop offset="1" stopColor="#151613" />
        </linearGradient>
      </defs>

      {/* Écran */}
      <rect x="96" y="22" width="288" height="188" rx="12" fill="#0b0c0a" stroke="#fff" strokeOpacity=".14" strokeWidth="2" />
      <rect x="104" y="30" width="272" height="172" rx="7" fill="#11130f" />
      <rect x="104" y="30" width="26" height="172" rx="7" fill="#0c0e0a" />
      {[48, 66, 84, 102].map((y) => (
        <rect key={y} x="112" y={y} width="10" height="10" rx="3" fill="currentColor" opacity={y === 48 ? 1 : 0.3} />
      ))}

      {/* Cartes de stats */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={138 + i * 80} y="38" width="72" height="30" rx="5" fill="#fff" fillOpacity=".04" stroke="#fff" strokeOpacity=".06" />
          <circle cx={150 + i * 80} cy="53" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x={162 + i * 80} y="48" width="34" height="3" rx="1.5" fill="#fff" fillOpacity=".35" />
          <rect x={162 + i * 80} y="56" width="22" height="3" rx="1.5" fill="#fff" fillOpacity=".18" />
        </g>
      ))}

      {/* Courbe */}
      <rect x="138" y="76" width="152" height="68" rx="5" fill="#fff" fillOpacity=".03" stroke="#fff" strokeOpacity=".06" />
      <path d="M146 134 L160 122 L174 128 L190 108 L206 116 L222 98 L238 106 L254 90 L270 100 L282 92 L282 138 L146 138 Z" fill="url(#pd-area)" />
      <path d="M146 134 L160 122 L174 128 L190 108 L206 116 L222 98 L238 106 L254 90 L270 100 L282 92" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      {/* Anneau */}
      <rect x="298" y="76" width="78" height="68" rx="5" fill="#fff" fillOpacity=".03" stroke="#fff" strokeOpacity=".06" />
      <circle cx="324" cy="110" r="17" fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="6" />
      <circle cx="324" cy="110" r="17" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="78 107" strokeLinecap="round" transform="rotate(-90 324 110)" />
      {[96, 108, 120].map((y) => (
        <rect key={y} x="348" y={y} width="20" height="3" rx="1.5" fill="#fff" fillOpacity=".25" />
      ))}

      {/* Barres */}
      <rect x="138" y="152" width="152" height="44" rx="5" fill="#fff" fillOpacity=".03" stroke="#fff" strokeOpacity=".06" />
      {bars.map((h, i) => (
        <rect key={i} x={146 + i * 8} y={190 - h} width="4" height={h} rx="1" fill="currentColor" opacity=".75" />
      ))}
      <rect x="298" y="152" width="78" height="44" rx="5" fill="#fff" fillOpacity=".03" stroke="#fff" strokeOpacity=".06" />
      {[50, 36, 24].map((w, i) => (
        <rect key={w} x="306" y={162 + i * 10} width={w} height="4" rx="2" fill="currentColor" opacity={0.8 - i * 0.2} />
      ))}

      {/* Socle */}
      <path d="M70 212 H410 L430 236 Q432 246 420 246 H60 Q48 246 50 236 Z" fill="url(#pd-base)" stroke="#fff" strokeOpacity=".1" />
      <rect x="200" y="214" width="80" height="6" rx="3" fill="#000" opacity=".5" />
    </svg>
  );
}

function Phones({ cls }: { cls: string }) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" className={cls} aria-hidden="true">
      <defs>
        <linearGradient id="pp-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity=".5" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".05" />
        </linearGradient>
      </defs>

      {/* Téléphone A */}
      <g transform="translate(112 10) rotate(-8 65 134)">
        <rect width="130" height="268" rx="22" fill="#0b0c0a" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />
        <rect x="45" y="8" width="40" height="9" rx="4.5" fill="#000" />
        <rect x="8" y="26" width="114" height="62" rx="10" fill="url(#pp-card)" />
        <rect x="16" y="36" width="30" height="4" rx="2" fill="#fff" fillOpacity=".5" />
        <rect x="16" y="68" width="50" height="6" rx="3" fill="#fff" fillOpacity=".6" />
        {[30, 54, 78, 102].map((cx) => (
          <circle key={cx} cx={cx} cy="108" r="9" fill="#fff" fillOpacity=".06" stroke="currentColor" strokeOpacity=".5" />
        ))}
        <rect x="8" y="128" width="114" height="58" rx="8" fill="#fff" fillOpacity=".04" />
        <path d="M16 174 L36 160 L52 166 L72 148 L92 156 L114 138" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {[198, 220, 242].map((y) => (
          <g key={y}>
            <circle cx="22" cy={y + 7} r="7" fill="currentColor" fillOpacity=".3" />
            <rect x="36" y={y + 1} width="46" height="4" rx="2" fill="#fff" fillOpacity=".5" />
            <rect x="36" y={y + 9} width="30" height="3" rx="1.5" fill="#fff" fillOpacity=".2" />
            <rect x="92" y={y + 4} width="22" height="5" rx="2.5" fill="currentColor" fillOpacity=".6" />
          </g>
        ))}
      </g>

      {/* Téléphone B */}
      <g transform="translate(250 30) rotate(7 65 134)">
        <rect width="130" height="268" rx="22" fill="#0b0c0a" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />
        <rect x="45" y="8" width="40" height="9" rx="4.5" fill="#000" />
        <circle cx="65" cy="58" r="17" fill="currentColor" fillOpacity=".35" />
        <rect x="40" y="86" width="50" height="5" rx="2.5" fill="#fff" fillOpacity=".6" />
        <rect x="52" y="96" width="26" height="3" rx="1.5" fill="#fff" fillOpacity=".25" />
        {[120, 144, 168].map((y) => (
          <rect key={y} x="12" y={y} width="106" height="18" rx="6" fill="#fff" fillOpacity=".05" />
        ))}
        <rect x="12" y="196" width="106" height="26" rx="8" fill="currentColor" fillOpacity=".22" />
        <rect x="12" y="232" width="106" height="26" rx="13" fill="currentColor" fillOpacity=".85" />
        <rect x="46" y="243" width="38" height="4" rx="2" fill="#0b0c0a" />
      </g>
    </svg>
  );
}

const nodes: [number, number][] = [
  [120, 70], [170, 40], [330, 48], [384, 100], [96, 168],
  [150, 232], [330, 228], [392, 182], [240, 58], [240, 232],
];

const terminals: [number, number][] = [[26, 18], [352, 14], [356, 196], [22, 192]];

function Network({ cls }: { cls: string }) {
  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" className={cls} aria-hidden="true">
      <defs>
        <radialGradient id="pn-glow">
          <stop offset="0" stopColor="currentColor" stopOpacity=".28" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="144" r="130" fill="url(#pn-glow)" />

      {/* Terminaux */}
      {terminals.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} opacity=".9">
          <rect width="98" height="62" rx="6" fill="#0b0c0a" stroke="#fff" strokeOpacity=".14" />
          <circle cx="9" cy="9" r="2" fill="#fff" fillOpacity=".3" />
          <circle cx="16" cy="9" r="2" fill="#fff" fillOpacity=".3" />
          {[60, 44, 70, 36].map((w, r) => (
            <rect key={r} x="10" y={20 + r * 10} width={w} height="3" rx="1.5" fill="currentColor" fillOpacity={0.55 - r * 0.08} />
          ))}
        </g>
      ))}

      {/* Liaisons */}
      {nodes.map(([x, y], i) => (
        <line key={`l${i}`} x1="240" y1="144" x2={x} y2={y} stroke="currentColor" strokeOpacity=".35" />
      ))}
      {nodes.map(([x, y], i) => (
        <rect key={`n${i}`} x={x - 6} y={y - 6} width="12" height="12" rx="3" fill="#0b0c0a" stroke="currentColor" strokeOpacity=".8" />
      ))}

      {/* Cube central */}
      <polygon points="240,114 268,130 240,146 212,130" fill="currentColor" fillOpacity=".6" />
      <polygon points="212,130 240,146 240,178 212,162" fill="currentColor" fillOpacity=".25" />
      <polygon points="268,130 240,146 240,178 268,162" fill="currentColor" fillOpacity=".4" />
    </svg>
  );
}

function Store() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="flex h-9 items-center gap-4 bg-[#d9cfc3]/90 px-5">
        <span className="h-2 w-14 rounded bg-[#2a1a12]/70" />
        <span className="h-2 w-8 rounded bg-[#2a1a12]/30" />
        <span className="h-2 w-8 rounded bg-[#2a1a12]/30" />
        <span className="ml-auto h-2 w-5 rounded bg-[#2a1a12]/50" />
      </div>
      <div
        className="relative flex-[1.15]"
        style={{
          background:
            "radial-gradient(circle at 78% 40%, rgba(255,190,120,.35), transparent 45%), linear-gradient(120deg,#7a3a1c,#c2622b 55%,#2b1810)",
        }}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{ background: "repeating-linear-gradient(90deg, rgba(0,0,0,.2) 0 14px, transparent 14px 28px)" }}
        />
        <div className="absolute left-8 top-1/2 h-2.5 w-28 -translate-y-1/2 rounded bg-white/70" />
      </div>
      <div className="grid flex-[0.8] grid-cols-4 gap-px bg-black/40">
        <div style={{ background: "repeating-linear-gradient(45deg,#3b1d10 0 8px,#c97b3a 8px 12px)" }} />
        <div style={{ background: "linear-gradient(#e8dcc8,#bfa88a)" }} />
        <div style={{ background: "radial-gradient(circle at 50% 40%,#d38a4a 0 18%,#5c2e17 19% 40%,#2a150c 41%)" }} />
        <div style={{ background: "repeating-linear-gradient(90deg,#b5532a 0 10px,#2a150c 10px 16px,#d9a441 16px 20px)" }} />
      </div>
    </div>
  );
}

export default function ProjectVisual({ visual, image, alt, compact = false }: Props) {
  const cls = `absolute inset-0 h-full w-full text-accent ${compact ? "p-6" : "p-4 pb-24"}`;

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background:
          visual === "store"
            ? "linear-gradient(135deg,#2a1a12,#120c09)"
            : "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(190,242,60,.10), transparent 70%), linear-gradient(135deg,#1b1c19,#0d0e0c)",
      }}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      ) : visual === "dashboard" ? (
        <Dashboard cls={cls} />
      ) : visual === "phones" ? (
        <Phones cls={cls} />
      ) : visual === "network" ? (
        <Network cls={cls} />
      ) : (
        <Store />
      )}
    </div>
  );
}