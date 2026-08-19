import { useState } from "react";
import { quizData } from "../data/quiz.js";

export default function Quiz({ onCompleted }) {
  const [picked, setPicked] = useState({});
  const [notified, setNotified] = useState(false);

  const score = Object.entries(picked).filter(([qi, oi]) => quizData[qi].correct === oi).length;
  const answeredCount = Object.keys(picked).length;

  function choose(qi, oi) {
    if (picked[qi] !== undefined) return;
    const next = { ...picked, [qi]: oi };
    setPicked(next);
    if (Object.keys(next).length === quizData.length && !notified) {
      setNotified(true);
      onCompleted?.();
    }
  }

  return (
    <div className="bg-card text-ink rounded-2xl p-6 md:p-7">
      <h2 className="font-display font-semibold text-2xl">AI Literacy Quiz</h2>
      <p className="text-[13.5px] text-ink-soft mt-1 mb-5">
        8 sawaal, bilingual. Apni samajh check karein. (Check your understanding.)
      </p>

      <div className="space-y-6">
        {quizData.map((item, qi) => {
          const pickedOi = picked[qi];
          return (
            <div key={qi}>
              <p className="font-semibold text-[14.5px] mb-2.5">{qi + 1}. {item.q}</p>
              <div className="space-y-2">
                {item.opts.map((opt, oi) => {
                  let cls = "bg-white border-ink/10 text-ink";
                  if (pickedOi !== undefined) {
                    if (oi === item.correct) cls = "bg-good/10 border-good text-ink";
                    else if (oi === pickedOi) cls = "bg-bad/10 border-bad text-ink";
                  }
                  return (
                    <button
                      key={oi}
                      disabled={pickedOi !== undefined}
                      onClick={() => choose(qi, oi)}
                      className={`block w-full text-left text-[13.5px] px-3.5 py-2.5 rounded-lg border transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="font-mono text-[13px] text-ink-soft mt-6">
        Score: {score}/{quizData.length} {answeredCount === quizData.length && "· complete"}
      </div>
    </div>
  );
}
