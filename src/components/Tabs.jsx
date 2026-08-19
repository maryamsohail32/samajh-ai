const TABS = [
  { id: "tutor", label: "Tutor" },
  { id: "misinfo", label: "Spot the Fake" },
  { id: "quiz", label: "Literacy Quiz" },
  { id: "about", label: "Pilot & About" },
];

export default function Tabs({ active, onChange }) {
  return (
    <nav className="flex gap-0 flex-wrap border-b border-white/10 sticky top-0 bg-shell/95 backdrop-blur z-10 -mx-1 px-1">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`font-mono text-[12px] md:text-[12.5px] tracking-wide uppercase py-3 mr-5 md:mr-6 relative transition-colors ${
            active === t.id ? "text-card" : "text-[#9FA4C4] hover:text-card"
          }`}
        >
          {t.label}
          {active === t.id && (
            <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-accent" />
          )}
        </button>
      ))}
    </nav>
  );
}
