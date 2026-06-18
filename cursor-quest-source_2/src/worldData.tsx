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

function LocationCard({
  emoji,
  title,
  initiative,
  color,
  delay,
}: {
  emoji: string;
  title: string;
  initiative: string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="rounded-2xl border border-ink/8 bg-white p-4 shadow-sm"
    >
      <div className="mb-2 text-2xl">{emoji}</div>
      <div className="text-sm font-bold text-ink">{title}</div>
      <div className="mt-1 text-xs leading-relaxed text-ink/55">{initiative}</div>
      <div className="mt-2.5">
        <span
          className="inline-block h-1 w-8 rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 1 — MEET BUILDER BECCA                                              */
/* ------------------------------------------------------------------------ */
function World1() {
  const obstacles = ["Generic marketing", "Corporate playbooks", "Overthinking"];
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
          Skipped the deck. Built the thing instead — five small worlds, one
          growth idea each, playable in about a minute.
        </p>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 2 — COMMUNITY ENGINE                                                */
/* ------------------------------------------------------------------------ */
function World2() {
  const locations = [
    { emoji: "💬", title: "Discord Island", initiative: "Ambassador Program — power users get early access & a real voice in roadmap calls.", color: accents.sky },
    { emoji: "⛰️", title: "Reddit Mountain", initiative: "Weekly Community Challenges — a build prompt every Monday, judged by the community.", color: accents.coral },
    { emoji: "🌲", title: "X Forest", initiative: "Build-in-Public Campaigns — spotlighting real threads of people shipping with Cursor.", color: accents.amber },
    { emoji: "🏫", title: "University Village", initiative: "Campus Outreach — Cursor chapters at CS programs, run by students for students.", color: accents.violet },
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 text-center">
        <Tag color={accents.amber}>Initiative: "Built With Cursor"</Tag>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {locations.map((loc, i) => (
          <LocationCard key={loc.title} {...loc} delay={0.1 * i} />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <StatCard value="4×" label="creator reach / mo" color={accents.sky} />
        <StatCard value="+38%" label="community-led signups" color={accents.coral} />
        <StatCard value="180+" label="ambassadors, yr 1" color={accents.amber} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 3 — CURSOR OLYMPICS                                                 */
/* ------------------------------------------------------------------------ */
function World3() {
  const events = [
    { emoji: "⚡", title: "Best AI Workflow", color: accents.amber },
    { emoji: "🎪", title: "Weirdest App", color: accents.coral },
    { emoji: "🛠️", title: "Most Useful App", color: accents.sky },
    { emoji: "😂", title: "Funniest Build", color: accents.violet },
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 text-center">
        <Tag color={accents.coral}>Monthly competition, four medal events</Tag>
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
        Winners get a feature on the Cursor homepage, a badge on their
        profile, and bragging rights in the Discord.
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 4 — BUILD IN PUBLIC MACHINE                                         */
/* ------------------------------------------------------------------------ */
function World4() {
  const streakDays = [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1];
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-5 text-center">
        <Tag color={accents.violet}>#30DaysOfCursor</Tag>
      </div>
      <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-ink/40">
            Live leaderboard
          </span>
          <span className="text-xs font-semibold text-violet-600" style={{ color: accents.violet }}>
            Day 14 of 30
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
                🔥 {p.streak}-day streak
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
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* WORLD 5 — CURSOR EVERYWHERE                                               */
/* ------------------------------------------------------------------------ */
function World5() {
  const builds = [
    { emoji: "⛳", title: "Golf tee-time booking agent" },
    { emoji: "🥾", title: "Personalized hiking trip planner" },
    { emoji: "💌", title: "Wedding seating chart optimizer" },
    { emoji: "🚀", title: "Weekend startup MVP" },
    { emoji: "📊", title: "Personal finance dashboard" },
    { emoji: "🐶", title: "Dog walking schedule app" },
  ];
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 text-center">
        <Tag color={accents.sky}>100 things built with Cursor (a sample of 6)</Tag>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {builds.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.07 * i, duration: 0.4 }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-ink/8 bg-white p-4 text-center shadow-sm"
          >
            <div className="mb-1.5 text-2xl">{b.emoji}</div>
            <div className="text-xs font-semibold leading-snug text-ink/70">
              {b.title}
            </div>
          </motion.div>
        ))}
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
    kicker: "Community",
    title: "Community Engine",
    theme: "Turn users into heroes.",
    accent: accents.amber,
    message: "Cursor doesn't need more ads. It needs more heroes.",
    render: World2,
  },
  {
    id: "world-3",
    kicker: "Engagement",
    title: "Cursor Olympics",
    theme: "Make building fun.",
    accent: accents.coral,
    message: "People don't just want tools. They want games, status, and belonging.",
    render: World3,
  },
  {
    id: "world-4",
    kicker: "Growth loop",
    title: "Build In Public Machine",
    theme: "Document the climb. Let everyone watch.",
    accent: accents.violet,
    message: "The best marketing is watching someone become a builder.",
    render: World4,
  },
  {
    id: "world-5",
    kicker: "Vision",
    title: "Cursor Everywhere",
    theme: "From weekend hacks to startup MVPs.",
    accent: accents.sky,
    message: "Cursor isn't selling software. Cursor is creating builders.",
    render: World5,
  },
];
