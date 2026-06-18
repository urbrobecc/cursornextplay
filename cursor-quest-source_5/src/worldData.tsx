import React from "react";
import { motion } from "framer-motion";

const accents = {
  amber: "#E8B35A",
  coral: "#E87D5A",
  sky: "#6FA8D8",
  violet: "#9B8AE8",
  ink: "#3A3A3C",
};

/* Small reusable bits ---------------------------------------------------- */

function Tag({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
      style={{ borderColor: `${color}33`, color, backgroundColor: `${color}0D` }}
    >
      {children}
    </span>
  );
}

function StatCard({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-ink/8 bg-white p-4 text-center shadow-sm"
    >
      <div className="text-2xl font-black" style={{ color }}>
        {value}
      </div>
      <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink/45">
        {label}
      </div>
    </motion.div>
  );
}

function StepCard({
  number,
  title,
  detail,
  color,
  delay,
}: {
  number: string;
  title: string;
  detail: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-ink/8 bg-white p-4 shadow-sm"
    >
      <div
        className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white"
        style={{ backgroundColor: color }}
      >
        {number}
      </div>
      <div className="text-sm font-bold text-ink">{title}</div>
      <div className="mt-1 text-xs leading-relaxed text-ink/55">{detail}</div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 1 — MEET BUILDER BECCA                                              */
/* ------------------------------------------------------------------------ */
function World1() {
  const obstacles = ["Generic cover letters", "Vague enthusiasm", "Overthinking"];
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
        {obstacles.map((o, i) => (
          <motion.div
            key={o}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 * i + 0.1 }}
            className="flex items-center gap-1.5 rounded-full bg-ink/[0.04] px-3.5 py-1.5"
          >
            <span className="text-xs">🚧</span>
            <span className="text-xs font-semibold text-ink/50 line-through">{o}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 text-center"
      >
        <p className="text-sm leading-relaxed text-ink/70">
          Skipped the deck. Built the thing instead. Five small worlds, one
          real operational idea each, playable in about a minute.
        </p>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 2 — THE AMBASSADOR LIFECYCLE GAP                                    */
/* ------------------------------------------------------------------------ */
function World2() {
  const stages = [
    { number: "1", title: "Apply", detail: "Structured intake, scored on the same rubric every time, not vibes.", color: accents.sky },
    { number: "2", title: "Activate", detail: "First 30 days have a defined task and a named point of contact, so no one goes quiet from confusion.", color: accents.coral },
    { number: "3", title: "Tier up", detail: "Clear, visible bar for leveling up. People can see exactly what unlocks the next tier.", color: accents.amber },
    { number: "4", title: "Re-engage or graduate", detail: "An automatic check-in trigger at day 60 and day 120, so fade-out is caught, not discovered three months later.", color: accents.violet },
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 text-center">
        <Tag color={accents.amber}>Most ambassador programs solve sourcing, not retention</Tag>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stages.map((s, i) => (
          <StepCard key={s.title} {...s} delay={0.1 * i} />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <StatCard value="60/120" label="day check-in triggers" color={accents.sky} />
        <StatCard value="1" label="rubric, applied every time" color={accents.coral} />
        <StatCard value="0" label="ambassadors lost to silence" color={accents.amber} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 3 — EVENT-IN-A-BOX                                                  */
/* ------------------------------------------------------------------------ */
function World3() {
  const kit = [
    { emoji: "✅", title: "Pre-event checklist", color: accents.amber },
    { emoji: "💰", title: "Budget template", color: accents.coral },
    { emoji: "🤝", title: "Vendor & venue list", color: accents.sky },
    { emoji: "📝", title: "Post-event report format", color: accents.violet },
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 text-center">
        <Tag color={accents.coral}>One kit, every city, no quality gap</Tag>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kit.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 14, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.45 }}
            whileHover={{ y: -4, rotate: 1 }}
            className="flex flex-col items-center rounded-2xl border border-ink/8 bg-white px-3 py-5 text-center shadow-sm"
          >
            <span className="mb-2 text-3xl">{e.emoji}</span>
            <span className="text-xs font-bold text-ink">{e.title}</span>
            <span
              className="mt-2 h-1 w-6 rounded-full"
              style={{ backgroundColor: e.color }}
            />
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-6 rounded-2xl border border-ink/8 bg-ink/[0.03] p-4 text-center text-sm text-ink/60"
      >
        A local organizer in Tokyo and one in Warsaw run the same quality
        event without Cursor's core team micromanaging either one. The kit
        carries the standard, not the headcount.
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 4 — THE OPS DASHBOARD, BUILT IN CURSOR                              */
/* ------------------------------------------------------------------------ */
function World4() {
  const programs = [
    { name: "Ambassadors — NA", status: "on track", color: accents.amber },
    { name: "Campus — Berlin chapter", status: "needs follow-up", color: accents.coral },
    { name: "Event — Tokyo meetup", status: "on track", color: accents.amber },
  ];
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-5 text-center">
        <Tag color={accents.violet}>Built using Cursor itself, not a generic spreadsheet</Tag>
      </div>
      <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-ink/40">
            Program status, one view
          </span>
          <span className="text-xs font-semibold" style={{ color: accents.violet }}>
            Live
          </span>
        </div>
        <div className="space-y-2.5">
          {programs.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i + 0.15 }}
              className="flex items-center justify-between rounded-xl bg-ink/[0.03] px-3.5 py-2.5"
            >
              <span className="text-sm font-semibold text-ink/80">{p.name}</span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-bold"
                style={{ backgroundColor: `${p.color}1A`, color: p.color }}
              >
                {p.status}
              </span>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 text-xs leading-relaxed text-ink/50"
        >
          No program falls through the cracks because someone forgot to check
          a separate doc. One glance shows what's healthy and what needs a
          human today, across every timezone.
        </motion.p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 5 — AMBASSADOR OLYMPICS                                             */
/* ------------------------------------------------------------------------ */
function World5() {
  const events = [
    { emoji: "🚀", title: "Best Onboarding Story", color: accents.amber },
    { emoji: "🌍", title: "Most Active Chapter", color: accents.coral },
    { emoji: "🛟", title: "Fastest First Response", color: accents.sky },
    { emoji: "🤝", title: "Best New-Member Mentor", color: accents.violet },
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 text-center">
        <Tag color={accents.coral}>Quarterly, judged by ambassadors, for ambassadors</Tag>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {events.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 14, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.45 }}
            whileHover={{ y: -4, rotate: 1 }}
            className="flex flex-col items-center rounded-2xl border border-ink/8 bg-white px-3 py-5 text-center shadow-sm"
          >
            <span className="mb-2 text-3xl">{e.emoji}</span>
            <span className="text-xs font-bold text-ink">{e.title}</span>
            <span
              className="mt-2 h-1 w-6 rounded-full"
              style={{ backgroundColor: e.color }}
            />
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-6 rounded-2xl border border-ink/8 bg-ink/[0.03] p-4 text-center text-sm text-ink/60"
      >
        Categories built from what ops actually cares about, not vanity
        metrics. Winners are nominated and judged by the ambassador cohort
        itself, so recognition reinforces the community instead of coming
        from the top down.
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 6 — PROGRAM HEALTH LEADERBOARD                                      */
/* ------------------------------------------------------------------------ */
function World6() {
  const streakDays = [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1];
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-5 text-center">
        <Tag color={accents.violet}>Visibility into engagement, before it becomes churn</Tag>
      </div>
      <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-ink/40">
            Ambassador activity, live
          </span>
          <span className="text-xs font-semibold text-violet-600" style={{ color: accents.violet }}>
            Week 6 of program
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { name: "@priya_builds", streak: 14, place: 1 },
            { name: "@max_ships_it", streak: 13, place: 2 },
            { name: "@devon.codes", streak: 12, place: 3 },
          ].map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i + 0.15 }}
              className="flex items-center justify-between rounded-xl bg-ink/[0.03] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-black text-ink/30">#{p.place}</span>
                <span className="text-sm font-semibold text-ink/80">{p.name}</span>
              </div>
              <span className="text-xs font-bold" style={{ color: accents.amber }}>
                🔥 {p.streak}-week active streak
              </span>
            </motion.div>
          ))}
        </div>
        <div className="mt-4 flex gap-1">
          {streakDays.map((d, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.02 * i + 0.4 }}
              className="h-5 flex-1 rounded-sm"
              style={{
                backgroundColor: d ? accents.amber : "#0B0B0C0F",
                transformOrigin: "bottom",
              }}
            />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 text-xs leading-relaxed text-ink/50"
        >
          The same leaderboard that celebrates the most active ambassadors
          also flags who's gone quiet, feeding straight into the lifecycle
          re-engagement triggers from earlier. Recognition and retention
          come from the same data.
        </motion.p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* EXPORT                                                                     */
/* ------------------------------------------------------------------------ */
export const WORLDS = [
  {
    id: "world-1",
    kicker: "Origin",
    title: "Meet Builder Becca",
    theme: "",
    accent: accents.ink,
    message: "Hi Cursor team. Instead of telling you what I'd do here, I built it.",
    render: World1,
  },
  {
    id: "world-2",
    kicker: "Ambassadors",
    title: "The Ambassador Lifecycle Gap",
    theme: "Sourcing isn't the hard part. Keeping people engaged is.",
    accent: accents.amber,
    message: "Most programs lose ambassadors quietly. This one would catch it in time.",
    render: World2,
  },
  {
    id: "world-3",
    kicker: "Events",
    title: "Event-in-a-Box",
    theme: "One operational kit, so quality doesn't depend on which city you're in.",
    accent: accents.coral,
    message: "Standardize the kit, not the people running it.",
    render: World3,
  },
  {
    id: "world-4",
    kicker: "Tooling",
    title: "An Ops Dashboard, Built in Cursor",
    theme: "Dogfooding the product to run the program that runs on it.",
    accent: accents.violet,
    message: "I'm comfortable building my own tools in Cursor. This is what I'd build first.",
    render: World4,
  },
  {
    id: "world-5",
    kicker: "Recognition",
    title: "Ambassador Olympics",
    theme: "Make recognition a program, not an afterthought.",
    accent: accents.coral,
    message: "The community should celebrate its own best operators, not just wait for HQ to notice.",
    render: World5,
  },
  {
    id: "world-6",
    kicker: "Health",
    title: "Program Health Leaderboard",
    theme: "The same data that celebrates activity also catches who's fading.",
    accent: accents.violet,
    message: "Retention and recognition shouldn't need two separate systems.",
    render: World6,
  },
];
