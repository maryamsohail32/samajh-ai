import { useState } from "react";
import { claims } from "../data/claims.js";

function randomIdx(exclude) {
  let n;
  do { n = Math.floor(Math.random() * claims.length); } while (n === exclude && claims.length > 1);
  return n;
}

export default function Misinfo() {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * claims.length));
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const claim = claims[idx];

  function judge(userSaysReal) {
    if (answered) return;
    const correct = userSaysReal === claim.real;
    setAnswered(true);
    setLastCorrect(correct);
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
  }

  function next() {
    setIdx((i) => randomIdx(i));
    setAnswered(false);
    setLastCorrect(null);
  }

  return (
    <div className="bg-card text-ink rounded-2xl p-6 md:p-7">
      <h2 className="font-display font-semibold text-2xl">Spot the Fake</h2>
      <p className="text-[13.5px] text-ink-soft mt-1 mb-5">
        Yeh claim sach hai ya jhooti? Judge karein, phir wajah parhein. (Judge if the claim is real or fake, then read why.)
      </p>

      <div className="bg-white border border-ink/10 rounded-xl p-5">
        <div className="font-mono text-[10.5px] uppercase tracking-wider text-ink-soft">
          Claim · {score.total + (answered ? 0 : 1)} attempted so far
        </div>
        <p className="text-[16.5px] font-medium leading-relaxed mt-2.5">{claim.text}</p>
      </div>

      <div className="flex gap-2.5 mt-4">
        <button
          disabled={answered}
          onClick={() => judge(true)}
          className="flex-1 py-3 rounded-lg font-semibold text-sm border-[1.5px] border-good text-good bg-white disabled:opacity-60 hover:bg-good/5 transition-colors"
        >
          ✓ Sach (Real)
        </button>
        <button
          disabled={answered}
          onClick={() => judge(false)}
          className="flex-1 py-3 rounded-lg font-semibold text-sm border-[1.5px] border-bad text-bad bg-white disabled:opacity-60 hover:bg-bad/5 transition-colors"
        >
          ✕ Jhooti (Fake)
        </button>
      </div>

      {answered && (
        <div
          className={`mt-4 p-4 rounded-lg text-[14px] leading-relaxed border ${
            lastCorrect ? "bg-good/10 border-good" : "bg-bad/10 border-bad"
          }`}
        >
          <b className="block font-display text-[15px] mb-1">
            {lastCorrect
              ? claim.real ? "Sahi — yeh sach hai (Correct — this is real)" : "Sahi — yeh jhooti hai (Correct — this is fake)"
              : claim.real ? "Yeh asal mein sach hai (Actually this is real)" : "Yeh asal mein jhooti hai (Actually this is fake)"}
          </b>
          {claim.why}
        </div>
      )}

      <div className="flex items-center justify-between mt-5">
        <button
          onClick={next}
          className="font-mono text-[12px] border border-ink/15 text-ink-soft rounded-lg px-3.5 py-2 hover:border-teal hover:text-ink transition-colors"
        >
          Agla Claim →
        </button>
        <span className="font-mono text-[12.5px] text-ink-soft">Score: {score.correct}/{score.total}</span>
      </div>
    </div>
  );
}
