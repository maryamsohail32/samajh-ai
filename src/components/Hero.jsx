import { useEffect, useState } from "react";
import Stitch from "./Stitch.jsx";

const PAIRS = [
  { en: "What is a neural network?", ur: "Neural network dimagh ke neurons jaisa ek system hai — pattern seekhta hai numbers se." },
  { en: "Why does AI sometimes lie?", ur: "AI 'hallucinate' karta hai — confident lehje mein ghalat jawab de sakta hai." },
  { en: "Is my data safe with chatbots?", ur: "Free chatbots ko sensitive data na dein — hamesha savdhaan rahein." },
  { en: "What is data drift?", ur: "Jab duniya badalti hai par model purana data pe train raha ho — accuracy gir sakti hai." },
];

function useTypewriter(pairs, speed = 32, pause = 1600) {
  const [idx, setIdx] = useState(0);
  const [enText, setEnText] = useState("");
  const [urText, setUrText] = useState("");
  const [phase, setPhase] = useState("en"); // en -> ur -> pause -> next

  useEffect(() => {
    let cancelled = false;
    const current = pairs[idx];

    async function typeOut(full, setter) {
      for (let i = 0; i <= full.length; i++) {
        if (cancelled) return;
        setter(full.slice(0, i));
        await new Promise((r) => setTimeout(r, speed));
      }
    }

    async function run() {
      setEnText("");
      setUrText("");
      setPhase("en");
      await typeOut(current.en, setEnText);
      if (cancelled) return;
      setPhase("ur");
      await typeOut(current.ur, setUrText);
      if (cancelled) return;
      await new Promise((r) => setTimeout(r, pause));
      if (cancelled) return;
      setIdx((i) => (i + 1) % pairs.length);
    }
    run();
    return () => { cancelled = true; };
  }, [idx]);

  return { enText, urText, phase };
}

export default function Hero({ onStart }) {
  const { enText, urText } = useTypewriter(PAIRS);

  return (
    <header className="pt-12 md:pt-16 pb-6">
      <div className="font-mono text-[11px] md:text-xs tracking-[0.16em] uppercase text-accent mb-3 animate-rise">
        AI for LDCs · SDG 4 Quality Education
      </div>

      <h1 className="font-display font-semibold text-[42px] leading-[0.98] md:text-[76px] tracking-tight text-card animate-rise" style={{ animationDelay: "60ms" }}>
        Samajh <span className="italic font-medium text-accent">AI</span>
      </h1>

      <p className="mt-4 max-w-xl text-[15px] md:text-base text-[#C9CDE4] leading-relaxed animate-rise" style={{ animationDelay: "120ms" }}>
        <span className="text-card font-medium">A bilingual AI-literacy companion</span> for students in
        under-resourced schools — Roman Urdu + English side by side, works on low bandwidth, no jargon.
      </p>

      {/* Live demo: signature typewriter ticker */}
      <div
        className="mt-8 max-w-xl bg-shell-deep/60 border border-white/10 rounded-2xl p-5 animate-rise"
        style={{ animationDelay: "200ms" }}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal mb-3">Live demo · try asking anything like this</div>
        <div className="min-h-[70px]">
          <p className="text-card text-[15px] md:text-[16px] font-medium">
            {enText}
            <span className="inline-block w-[7px] h-[16px] bg-accent ml-0.5 align-middle animate-pulse" />
          </p>
          <p className="text-[#9FA4C4] text-[14px] mt-2 italic">
            {urText}
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4 animate-rise" style={{ animationDelay: "260ms" }}>
        <button
          onClick={onStart}
          className="bg-accent hover:bg-accent-deep text-shell-deep font-semibold text-sm rounded-full px-6 py-3 transition-colors"
        >
          Ask your first question →
        </button>
        <span className="font-mono text-[11px] text-[#7F84A8]">no signup · free · works on 2G</span>
      </div>

      <div className="mt-10">
        <Stitch color="#F2A93B" />
      </div>
    </header>
  );
}
