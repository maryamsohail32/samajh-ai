import { useEffect, useState } from "react";

export default function About() {
  const [stats, setStats] = useState({ sessions: 0, questions: 0, quiz: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => setStats(d))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  return (
    <div className="bg-card text-ink rounded-2xl p-6 md:p-7">
      <h2 className="font-display font-semibold text-2xl">Why this exists</h2>
      <p className="text-[13.5px] text-ink-soft mt-1 mb-5">
        Prototype for AI for SDGs — Global Youth AI Future Innovation Competition 2026 (Track: AI for LDCs)
      </p>
      <p className="text-[14.5px] leading-relaxed">
        Most AI-literacy tools assume good bandwidth, English fluency, and prior technical background — three
        things a lot of students in Pakistan don't reliably have. Samajh AI is text-first, works over slow
        connections, and explains ideas in the language people actually think in: a mix of Roman Urdu and English.
        It reuses infrastructure already built and deployed for two earlier projects — Al-Bayan's bilingual
        streaming setup and KarachiWatts's low-cost deployment pattern.
      </p>

      <div className="grid grid-cols-3 gap-3.5 my-6">
        <Stat n={stats.sessions} l="Pilot sessions" />
        <Stat n={stats.questions} l="Questions asked" />
        <Stat n={stats.quiz} l="Quiz completions" />
      </div>

      <div className="text-[12.5px] text-ink-soft border-t border-ink/10 pt-4 leading-relaxed">
        {loaded
          ? "These numbers are live, anonymous usage counters — the same evidence a real-world pilot needs for the competition's TRL 6 requirement. No names or personal data are collected, only counts."
          : "Loading pilot data…"}
      </div>
    </div>
  );
}

function Stat({ n, l }) {
  return (
    <div className="bg-white border border-ink/10 rounded-xl p-4 text-center">
      <div className="font-display font-semibold text-3xl text-shell">{n ?? 0}</div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-soft mt-1">{l}</div>
    </div>
  );
}
