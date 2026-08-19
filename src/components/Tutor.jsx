import { useEffect, useRef, useState } from "react";

const QUICK = [
  { label: "Neural network kya hai?", q: "Neural network kya hoti hai, simple example ke saath samjhao" },
  { label: "AI vs ML vs DL?", q: "What is the difference between AI, machine learning, and deep learning?" },
  { label: "AI jhoot kyun bolta hai?", q: "Chatbot jhooti baat kyun bol deta hai (hallucination)?" },
  { label: "Kya mera data safe hai?", q: "Is my data safe when I use a free AI chatbot?" },
];

export default function Tutor({ onAsked }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, loading]);

  async function ask(question) {
    if (!question.trim() || loading) return;
    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setLoading(true);
    onAsked?.();
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "ai", text: data.reply || "Maaf kijiye, jawab nahi mil saka." }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "ai", text: "Connection issue — please try again in a moment." }]);
    }
    setLoading(false);
  }

  return (
    <div className="bg-card text-ink rounded-2xl p-6 md:p-7">
      <h2 className="font-display font-semibold text-2xl">Ask about AI, in your own words</h2>
      <p className="text-[13.5px] text-ink-soft mt-1 mb-5">
        Koi bhi AI concept poochein — English mein ya Roman Urdu mein. Jawab dono zubano mein milega.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {QUICK.map((c) => (
          <button
            key={c.label}
            onClick={() => ask(c.q)}
            className="font-mono text-[11.5px] bg-card-dim border border-ink/10 hover:border-teal hover:text-ink text-ink-soft rounded-full px-3 py-1.5 transition-colors"
          >
            {c.label}
          </button>
        ))}
      </div>

      <div ref={logRef} className="max-h-[420px] overflow-y-auto pr-1 mb-4 space-y-2.5">
        {messages.length === 0 && (
          <div className="text-ink-soft text-[13.5px] italic py-6 text-center">
            Ask your first question above, or tap a suggestion.
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`text-[14.5px] leading-relaxed rounded-xl px-4 py-3 whitespace-pre-wrap ${
              m.role === "user"
                ? "bg-card-dim border border-ink/10 ml-[14%]"
                : "bg-white border border-ink/10"
            }`}
          >
            {m.role === "ai" && (
              <span className="block font-mono text-[10px] uppercase tracking-wider text-teal mb-1.5">Samajh AI</span>
            )}
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="bg-white border border-ink/10 rounded-xl px-4 py-3 text-[14.5px] text-ink-soft italic">
            Soch raha hoon... (thinking)
          </div>
        )}
      </div>

      <div className="flex gap-2.5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask(input)}
          placeholder="Apna sawaal likhein... (type your question)"
          className="flex-1 text-[14.5px] px-3.5 py-3 rounded-lg border border-ink/15 bg-white focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          onClick={() => ask(input)}
          disabled={loading}
          className="bg-accent hover:bg-accent-deep disabled:opacity-50 text-shell-deep font-semibold text-sm rounded-lg px-5 py-3 transition-colors"
        >
          Poochein
        </button>
      </div>
    </div>
  );
}
