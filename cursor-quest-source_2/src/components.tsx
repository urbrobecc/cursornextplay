import { useId, useMemo } from "react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------------ */
/* BUILDER BECCA — character illustration                                    */
/* ------------------------------------------------------------------------ */
export function BuilderBecca({
  size = 80,
  pose = "stand",
}: {
  size?: number;
  pose?: "stand" | "wave" | "hop";
}) {
  const idBase = useId().replace(/:/g, "");
  const jacketGradientId = `${idBase}-builder-jacket-cute`;
  const heartGradientId = `${idBase}-builder-heart-cute`;

  return (
    <motion.svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 80 100"
      fill="none"
      animate={
        pose === "wave"
          ? { rotate: [0, -2, 2, -2, 0] }
          : pose === "hop"
          ? { y: [0, -10, 0] }
          : {}
      }
      transition={{ duration: pose === "wave" ? 1.6 : 0.5, repeat: pose === "wave" ? Infinity : 0, repeatDelay: 0.6 }}
    >
      <defs>
        <linearGradient id={jacketGradientId} x1="26" y1="38" x2="54" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2C66E" />
          <stop offset="1" stopColor="#E89A3D" />
        </linearGradient>
        <linearGradient id={heartGradientId} x1="39" y1="52" x2="47" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF8BA7" />
          <stop offset="1" stopColor="#E85C7A" />
        </linearGradient>
      </defs>

      {/* shadow */}
      <ellipse cx="40" cy="96" rx="18" ry="3.8" fill="#0B0B0C" opacity="0.09" />

      {/* legs */}
      <rect x="29" y="67" width="9.5" height="20" rx="4.75" fill="#3A3A3C" />
      <rect x="41.5" y="67" width="9.5" height="20" rx="4.75" fill="#3A3A3C" />
      {/* tiny socks */}
      <rect x="29.5" y="80" width="8.5" height="5" rx="2" fill="#FFF4DF" />
      <rect x="42" y="80" width="8.5" height="5" rx="2" fill="#FFF4DF" />
      {/* shoes */}
      <rect x="26" y="85" width="14" height="7" rx="3.5" fill="#0B0B0C" />
      <rect x="40" y="85" width="14" height="7" rx="3.5" fill="#0B0B0C" />
      <circle cx="35.5" cy="87.5" r="1" fill="#FFFFFF" opacity="0.55" />
      <circle cx="49.5" cy="87.5" r="1" fill="#FFFFFF" opacity="0.55" />

      {/* far arm (behind body, static) */}
      <rect x="56" y="44" width="10" height="24" rx="5" fill="#F4CBA3" transform="rotate(6 61 44)" />
      <rect x="56" y="44" width="11" height="9" rx="4.5" fill="#D89A3A" transform="rotate(6 61.5 48.5)" />
      <circle cx="62.5" cy="68.5" r="4.2" fill="#F4CBA3" />

      {/* near arm (animates on wave) */}
      <motion.g
        animate={pose === "wave" ? { rotate: [0, -28, 6, -28, 0] } : {}}
        transition={{ duration: 1.6, repeat: pose === "wave" ? Infinity : 0, repeatDelay: 0.6 }}
        style={{ originX: "19px", originY: "44px" }}
      >
        <rect x="14" y="44" width="10" height="24" rx="5" fill="#F4CBA3" transform="rotate(-6 19 44)" />
        <rect x="13" y="44" width="11" height="9" rx="4.5" fill="#D89A3A" transform="rotate(-6 18.5 48.5)" />
        <circle cx="17" cy="68.5" r="4.2" fill="#F4CBA3" />
        {pose === "wave" && (
          <motion.path
            d="M13.5 36.5 C11.5 33, 6.5 34.5, 7.4 39 C8.1 42.6, 13.5 45, 13.5 45 C13.5 45, 18.9 42.6, 19.6 39 C20.5 34.5, 15.5 33, 13.5 36.5 Z"
            fill="#FF8BA7"
            initial={{ opacity: 0, scale: 0.7, y: 5 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 0.9], y: [5, 0, -8, -14] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6 }}
            style={{ transformOrigin: "13.5px 40px" }}
          />
        )}
      </motion.g>

      {/* jacket / torso */}
      <path d="M25 44 Q25 37 40 37 Q55 37 55 44 L52 69 Q40 73 28 69 Z" fill={`url(#${jacketGradientId})`} />
      <path d="M29 42 Q40 36 51 42" stroke="#FFE3A8" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
      <path d="M40 38 L40 70" stroke="#D89A3A" strokeWidth="1.2" opacity="0.5" />
      <path d="M32 40 L36 66 M48 40 L44 66" stroke="#D89A3A" strokeWidth="1" opacity="0.4" />
      <path
        d="M43 53.2 C41.3 50.8, 37.6 52, 38.2 55.2 C38.8 58.2, 43 60.5, 43 60.5 C43 60.5, 47.2 58.2, 47.8 55.2 C48.4 52, 44.7 50.8, 43 53.2 Z"
        fill={`url(#${heartGradientId})`}
      />
      <path d="M31 50 H35 M45 50 H49" stroke="#FFEBC5" strokeWidth="1.4" opacity="0.7" strokeLinecap="round" />

      {/* neck */}
      <rect x="35" y="30" width="10" height="9" fill="#F1C39A" />

      {/* head (skin) */}
      <circle cx="40" cy="22.5" r="15.4" fill="#F1C39A" />
      <circle cx="35" cy="32" r="2.6" fill="#E9A97F" opacity="0.18" />
      <circle cx="45" cy="32" r="2.6" fill="#E9A97F" opacity="0.18" />

      {/* ears */}
      <ellipse cx="24.9" cy="23.5" rx="2.6" ry="3.5" fill="#F1C39A" />
      <ellipse cx="55.1" cy="23.5" rx="2.6" ry="3.5" fill="#F1C39A" />

      {/* hair back volume — wider than skull, gives real shape */}
      <path
        d="M23 24 C21.5 12.5, 27.5 3.5, 40 3.5 C52.5 3.5, 58.5 12.5, 57 24 C57 31.5, 53.5 38, 49 41 C52.5 30, 50 18, 40 18 C30 18, 27.5 30, 31 41 C26.5 38, 23 31.5, 23 24 Z"
        fill="#3B2A1E"
      />

      {/* hair front fringe with natural center part */}
      <path
        d="M26 16 C26 8.5, 33 5, 40 5 C47 5, 54 8.5, 54 16 C54 18.5, 52.5 19.5, 51 18 C48 14, 44 12.5, 40 12.5 C36 12.5, 32 14, 29 18 C27.5 19.5, 26 18.5, 26 16 Z"
        fill="#3B2A1E"
      />
      {/* face-framing strands */}
      <path d="M27 17 C25.5 23, 26 29, 28.5 33" stroke="#3B2A1E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M53 17 C54.5 23, 54 29, 51.5 33" stroke="#3B2A1E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* subtle highlight strands for dimension */}
      <path d="M33 8 C32 11, 31.5 14, 32 17" stroke="#4A3826" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M47 8 C48 11, 48.5 14, 48 17" stroke="#4A3826" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.6" />
      {/* sunny hair pin */}
      <path d="M51.5 12 L53 15.2 L56.5 15.7 L54 18.2 L54.6 21.8 L51.5 20.1 L48.4 21.8 L49 18.2 L46.5 15.7 L50 15.2 Z" fill="#FFE27A" stroke="#D89A3A" strokeWidth="0.7" />

      {/* glasses — sized to the face, clear of the hairline */}
      <rect x="28" y="20.2" width="11.2" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.08" stroke="#2B1D14" strokeWidth="1.6" />
      <rect x="40.8" y="20.2" width="11.2" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.08" stroke="#2B1D14" strokeWidth="1.6" />
      <line x1="39" y1="23.5" x2="40.5" y2="23.5" stroke="#2B1D14" strokeWidth="1.6" />
      <line x1="26.5" y1="21.5" x2="28.5" y2="22" stroke="#2B1D14" strokeWidth="1.4" />
      <line x1="51" y1="22" x2="53" y2="21.5" stroke="#2B1D14" strokeWidth="1.4" />

      {/* eyes */}
      <circle cx="33.7" cy="24.3" r="1.55" fill="#2B1D14" />
      <circle cx="46.3" cy="24.3" r="1.55" fill="#2B1D14" />
      <circle cx="33.15" cy="23.75" r="0.45" fill="#FFFFFF" />
      <circle cx="45.75" cy="23.75" r="0.45" fill="#FFFFFF" />

      {/* eyebrows */}
      <path d="M31.5 19.5 Q33.7 18.3 36 19.5" stroke="#3B2A1E" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M43.5 19.5 Q45.7 18.3 48 19.5" stroke="#3B2A1E" strokeWidth="1.1" fill="none" strokeLinecap="round" />

      {/* smile */}
      <path d="M35 29.3 Q40 33.7 45 29.3" stroke="#A9684A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M37.2 30.5 Q40 32.2 42.8 30.5 Q40 34 37.2 30.5 Z" fill="#FFFFFF" opacity="0.65" />

      {/* blush */}
      <ellipse cx="30.5" cy="28" rx="3.2" ry="1.8" fill="#F08FA0" opacity="0.52" />
      <ellipse cx="49.5" cy="28" rx="3.2" ry="1.8" fill="#F08FA0" opacity="0.52" />
      <path d="M27.5 27.8 L29 27.2 M31 28.8 L32.5 28.2" stroke="#FFFFFF" strokeWidth="0.55" opacity="0.45" strokeLinecap="round" />
      <path d="M46.5 28.2 L48 28.8 M51 27.2 L52.5 27.8" stroke="#FFFFFF" strokeWidth="0.55" opacity="0.45" strokeLinecap="round" />

      {/* tiny sparkle for extra charm */}
      <motion.g
        animate={{ scale: [1, 1.18, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "61px 12px" }}
      >
        <path d="M61 6 L62.4 10.6 L67 12 L62.4 13.4 L61 18 L59.6 13.4 L55 12 L59.6 10.6 Z" fill="#FFE27A" />
        <circle cx="68" cy="21" r="1.2" fill="#FFB3C7" opacity="0.8" />
      </motion.g>
    </motion.svg>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD MAP TRAIL — the signature element                                   */
/* ------------------------------------------------------------------------ */
export function WorldMapTrail({
  totalWorlds,
  currentIndex,
  jumping,
  accentColor,
}: {
  totalWorlds: number;
  currentIndex: number;
  jumping: boolean;
  accentColor: string;
}) {
  const nodes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < totalWorlds; i++) {
      const x = (i / (totalWorlds - 1)) * 100;
      const wobble = i % 2 === 0 ? -10 : 10;
      arr.push({ x, y: 50 + wobble });
    }
    return arr;
  }, [totalWorlds]);

  const pathD = useMemo(() => {
    return nodes
      .map((n, i) => `${i === 0 ? "M" : "L"} ${n.x} ${n.y}`)
      .join(" ");
  }, [nodes]);

  const charX = nodes[currentIndex]?.x ?? 0;
  const charY = nodes[currentIndex]?.y ?? 50;

  return (
    <div className="relative mx-auto h-24 w-full max-w-2xl sm:h-28">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d={pathD}
          fill="none"
          stroke="#0B0B0C"
          strokeOpacity="0.12"
          strokeWidth="0.8"
          strokeDasharray="2.5 2.5"
          strokeLinecap="round"
        />
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={i === currentIndex ? 2.6 : 1.8}
            fill={i <= currentIndex ? accentColor : "#0B0B0C"}
            fillOpacity={i <= currentIndex ? 1 : 0.15}
          />
        ))}
      </svg>

      <motion.div
        className="absolute"
        style={{ left: `${charX}%`, top: `${charY}%` }}
        animate={{
          y: jumping ? [0, -22, 0] : [0, -3, 0],
          x: jumping ? [0, 6, 0] : 0,
        }}
        transition={{
          duration: jumping ? 0.7 : 1.8,
          repeat: jumping ? 0 : Infinity,
          ease: jumping ? [0.34, 1.56, 0.64, 1] : "easeInOut",
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <BuilderBecca size={46} pose="stand" />
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* PROGRESS BAR                                                               */
/* ------------------------------------------------------------------------ */
export function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="mx-auto flex max-w-xs items-center gap-3 sm:max-w-sm">
      <span className="whitespace-nowrap text-xs font-bold text-ink/40">
        {current}/{total}
      </span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.07]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600"
          initial={false}
          animate={{ width: `${(current / total) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

/* ------------------------------------------------------------------------ */
/* CONFETTI                                                                   */
/* ------------------------------------------------------------------------ */
export function Confetti() {
  const pieces = useMemo(() => {
    const colors = ["#E8B35A", "#E87D5A", "#6FA8D8", "#9B8AE8", "#0B0B0C"];
    return Array.from({ length: 60 }, (_, i) => {
      const seed = i + 1;
      return {
        id: i,
        x: seededRandom(seed) * 100,
        delay: seededRandom(seed + 100) * 0.6,
        duration: 2.2 + seededRandom(seed + 200) * 1.4,
        color: colors[i % colors.length],
        size: 5 + seededRandom(seed + 300) * 5,
        rotate: seededRandom(seed + 400) * 360,
      };
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0 rounded-sm"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.5,
            backgroundColor: p.color,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: "110vh",
            opacity: [1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{
            delay: p.delay,
            duration: p.duration,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* PARTICLE FIELD — ambient background                                       */
/* ------------------------------------------------------------------------ */
export function ParticleField() {
  const dots = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const seed = i + 501;
      return {
        id: i,
        x: seededRandom(seed) * 100,
        y: seededRandom(seed + 100) * 100,
        size: 3 + seededRandom(seed + 200) * 4,
        duration: 6 + seededRandom(seed + 300) * 6,
        delay: seededRandom(seed + 400) * 4,
      };
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-60">
      {dots.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full bg-amber-300/25"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size }}
          animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
