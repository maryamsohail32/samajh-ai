import { useEffect, useRef, useState } from "react";
import Hero from "./components/Hero.jsx";
import Tabs from "./components/Tabs.jsx";
import Tutor from "./components/Tutor.jsx";
import Misinfo from "./components/Misinfo.jsx";
import Quiz from "./components/Quiz.jsx";
import About from "./components/About.jsx";
import Stitch from "./components/Stitch.jsx";

export default function App() {
  const [tab, setTab] = useState("tutor");
  const tutorRef = useRef(null);
  const loggedSession = useRef(false);

  useEffect(() => {
    if (loggedSession.current) return;
    loggedSession.current = true;
    fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "session" }),
    }).catch(() => {});
  }, []);

  function logEvent(type) {
    fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    }).catch(() => {});
  }

  function scrollToTutor() {
    setTab("tutor");
    requestAnimationFrame(() => tutorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <div className="min-h-screen text-card">
      <div className="max-w-[920px] mx-auto px-5 pb-20">
        <Hero onStart={scrollToTutor} />

        <div ref={tutorRef}>
          <Tabs active={tab} onChange={setTab} />
        </div>

        <div className="pt-7">
          {tab === "tutor" && <Tutor onAsked={() => logEvent("question")} />}
          {tab === "misinfo" && <Misinfo />}
          {tab === "quiz" && <Quiz onCompleted={() => logEvent("quiz")} />}
          {tab === "about" && <About />}
        </div>

        <div className="mt-10">
          <Stitch color="#2FA6A6" />
        </div>
        <footer className="font-mono text-[11px] text-[#6a6f93] text-center pt-5 tracking-wide">
          SAMAJH AI — PROTOTYPE BUILD — NOT YET PILOT-VALIDATED
        </footer>
      </div>
    </div>
  );
}
