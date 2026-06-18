import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  WorldMapTrail,
  Confetti,
  BuilderBecca,
  ProgressBar,
  ParticleField,
} from "./components";
import { WORLDS } from "./worldData";
import { useSound } from "./useSound";

export default function App() {
  const [stage, setStage] = useState<"intro" | "world" | "final">("intro");
  const [worldIndex, setWorldIndex] = useState(0); // 0-4
  const [jumping, setJumping] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const { playClick, playJump, playWin } = useSound();

  const totalWorlds = WORLDS.length;

  const handleStart = () => {
    playClick();
    setStage("world");
    window.scrollTo({ top: 0 });
  };

  const handleNext = useCallback(() => {
    if (jumping) return;
    playJump();
    setJumping(true);
    window.scrollTo({ top: 0 });

    setTimeout(() => {
      if (worldIndex < totalWorlds - 1) {
        setWorldIndex((i) => i + 1);
        setJumping(false);
      } else {
        setStage("final");
        setJumping(false);
        playWin();
        setShowConfetti(true);
      }
      window.scrollTo({ top: 0 });
    }, 700);
  }, [jumping, worldIndex, totalWorlds, playJump, playWin]);

  const handleRestart = () => {
    playClick();
    setWorldIndex(0);
    setStage("intro");
    setShowConfetti(false);
    window.scrollTo({ top: 0 });
  };

  const currentWorld = WORLDS[worldIndex];

  return (
    <div className="relative min-h-screen w-full bg-white overflow-hidden font-sans text-ink selection:bg-amber-200">
      <ParticleField />

      {/* Top bar: progress */}
      {stage === "world" && (
        <div className="fixed top-0 left-0 right-0 z-30 px-4 sm:px-8 pt-5">
          <ProgressBar current={worldIndex + 1} total={totalWorlds} />
        </div>
      )}

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <IntroScreen key="intro" onStart={handleStart} />
        )}

        {stage === "world" && (
          <WorldScreen
            key={`world-${worldIndex}`}
            world={currentWorld}
            index={worldIndex}
            total={totalWorlds}
            jumping={jumping}
            onNext={handleNext}
          />
        )}

        {stage === "final" && (
          <FinalScreen key="final" onRestart={handleRestart} />
        )}
      </AnimatePresence>

      {showConfetti && <Confetti />}
    </div>
  );
}

/* ---------------------------------------------------------- */
/* INTRO SCREEN                                                 */
/* ---------------------------------------------------------- */
function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8"
      >
        <BuilderBecca size={120} pose="wave" />
      </motion.div>

      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-3 text-[13px] font-semibold uppercase tracking-[0.25em] text-amber-600"
      >
        A job application, sort of
      </motion.p>

      <motion.h1
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-4 max-w-2xl text-4xl font-black leading-[1.05] tracking-tight text-ink sm:text-6xl"
      >
        Cursor Quest
        <span className="block text-2xl font-bold text-ink/50 sm:text-3xl mt-2">
          The First 100 Days
        </span>
      </motion.h1>

      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mb-10 max-w-md text-base text-ink/60 sm:text-lg"
      >
        Six worlds. Ninety seconds. One real operational idea per stop for
        how I'd run Cursor's community programs as your next Community
        Manager.
      </motion.p>

      <motion.button
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.62, duration: 0.5 }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
        className="group relative rounded-full bg-ink px-9 py-4 text-base font-bold text-white shadow-[0_8px_0_0_rgba(11,11,12,0.15)] transition-shadow hover:shadow-[0_6px_0_0_rgba(11,11,12,0.15)]"
      >
        <span className="flex items-center gap-2">
          Start the quest
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </span>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="mt-6 text-xs text-ink/35"
      >
        Built by Becca Meyer, in lieu of a cover letter.
      </motion.p>
    </motion.div>
  );
}

/* ---------------------------------------------------------- */
/* WORLD SCREEN                                                  */
/* ---------------------------------------------------------- */
function WorldScreen({
  world,
  index,
  total,
  jumping,
  onNext,
}: {
  world: (typeof WORLDS)[number];
  index: number;
  total: number;
  jumping: boolean;
  onNext: () => void;
}) {
  const isLast = index === total - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center px-5 pb-12 pt-28 sm:pt-32"
    >
      {/* World map trail with hopping character */}
      <div className="mb-8 w-full">
        <WorldMapTrail
          totalWorlds={total}
          currentIndex={index}
          jumping={jumping}
          accentColor={world.accent}
        />
      </div>

      {/* World content card */}
      <motion.div
        key={world.id}
        initial={{ y: 24, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        <div className="mb-6 text-center">
          <span
            className="mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]"
            style={{
              backgroundColor: `${world.accent}1A`,
              color: world.accent,
            }}
          >
            World {index + 1} of {total} · {world.kicker}
          </span>
          <h2 className="text-3xl font-black tracking-tight text-ink sm:text-5xl">
            {world.title}
          </h2>
          {world.theme && (
            <p className="mx-auto mt-3 max-w-xl text-base text-ink/55 sm:text-lg">
              {world.theme}
            </p>
          )}
        </div>

        {world.render()}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-10 max-w-xl text-center text-lg font-semibold italic text-ink/75 sm:text-xl"
        >
          "{world.message}"
        </motion.p>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        disabled={jumping}
        className="mt-10 flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-[0_6px_0_0_rgba(11,11,12,0.12)] transition-opacity disabled:opacity-60"
        style={{ backgroundColor: world.accent }}
      >
        {isLast ? "See the scorecard" : "Next world"}
        <span>{isLast ? "🏁" : "→"}</span>
      </motion.button>
    </motion.div>
  );
}

/* ---------------------------------------------------------- */
/* FINAL SCREEN                                                  */
/* ---------------------------------------------------------- */
function FinalScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-16 text-center"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6"
      >
        <FlagPole />
      </motion.div>

      <motion.h2
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-ink sm:text-5xl"
      >
        Cursor isn't selling software.
        <br />
        <span className="text-amber-600">Cursor is creating builders.</span>
      </motion.h2>

      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="mt-10 w-full"
      >
        <Scorecard />
      </motion.div>

      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="mailto:meyer.rebecca.chs@gmail.com?subject=Let's%20talk%20about%20the%20Community%20Manager%20role"
          className="rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white shadow-[0_6px_0_0_rgba(11,11,12,0.15)] transition-transform hover:-translate-y-0.5"
        >
          meyer.rebecca.chs@gmail.com
        </a>
        <button
          onClick={onRestart}
          className="rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-sm font-bold text-ink/70 transition-colors hover:border-ink/30 hover:text-ink"
        >
          Restart quest ↺
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-10 text-sm font-medium tracking-wide text-ink/40"
      >
        Built by Becca Meyer · Future Community Manager @ Cursor
      </motion.p>
    </motion.div>
  );
}

function FlagPole() {
  return (
    <svg width="64" height="100" viewBox="0 0 64 100" fill="none">
      <rect x="29" y="0" width="4" height="100" rx="2" fill="#0B0B0C" fillOpacity="0.85" />
      <motion.path
        d="M33 8 L60 18 L33 28 Z"
        fill="#E8B35A"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
        style={{ transformOrigin: "33px 18px" }}
      />
      <circle cx="31" cy="6" r="6" fill="#E8B35A" />
    </svg>
  );
}

function Scorecard() {
  const rows = [
    { label: "Program Operations", score: 97, blurb: "Ambassador lifecycle, not just sourcing" },
    { label: "Process Design", score: 95, blurb: "Spots the gap, builds the workflow" },
    { label: "Cross-Timezone Execution", score: 93, blurb: "Multiple workstreams, nothing dropped" },
    { label: "Builds Own Tooling", score: 98, blurb: "Built this entire thing in Cursor" },
    { label: "Community Empathy", score: 99, blurb: "Energized by the people, not just the process" },
  ];

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-6 text-left shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] sm:p-8">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink/40">
        Why Becca would be a strong Community Manager hire at Cursor
      </p>
      <div className="space-y-4">
        {rows.map((row, i) => (
          <motion.div
            key={row.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.4 }}
          >
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="text-sm font-bold text-ink">{row.label}</span>
              <span className="text-sm font-black text-amber-600">{row.score}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-ink/[0.06]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-600"
                initial={{ width: 0 }}
                animate={{ width: `${row.score}%` }}
                transition={{ delay: 0.15 * i + 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <p className="mt-1 text-xs text-ink/45">{row.blurb}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
