import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Download,
  Menu,
  X,
  Command,
  ScanLine,
  ChevronUp,
  MessageSquare,
  Code2,
} from "lucide-react";
import Hero from "../components/Hero";
import Dialog from "../components/Dialog";
import Projects, { Detail } from "../sections/Projects";
import { About, Skills, Background, Contact } from "../sections/Background";
import { person, nav, projects } from "../data/portfolio";
import type { Project } from "../types/portfolio";
const Palette = lazy(() =>
  import("../components/Tools").then((m) => ({ default: m.Palette })),
);
const Assistant = lazy(() =>
  import("../components/Tools").then((m) => ({ default: m.Assistant })),
);
const Shell = lazy(() =>
  import("../components/Tools").then((m) => ({ default: m.Shell })),
);
type Panel = "palette" | "assistant" | "terminal" | "resume" | Project | null;
export default function Portfolio() {
  const [panel, setPanel] = useState<Panel>(null),
    [menu, setMenu] = useState(false),
    [active, setActive] = useState("home"),
    [progress, setProgress] = useState(0),
    [light, setLight] = useState(() => {
      try {
        return localStorage.getItem("yr-theme") === "light";
      } catch {
        return false;
      }
    });
  const close = useCallback(() => setPanel(null), []);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    try {
      localStorage.setItem("yr-theme", light ? "light" : "dark");
    } catch {
      /* Optional preference. */
    }
  }, [light]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPanel((v) => (v === "palette" ? null : "palette"));
        setMenu(false);
      }
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]"),
    ).filter((s) => nav.some((n) => n.toLowerCase() === s.id));
    let frame = 0;
    const update = () => {
      setProgress(
        scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight),
      );
      setActive(
        sections
          .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4)
          .at(-1)?.id || "home",
      );
      frame = 0;
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  function go(name: string) {
    const p = projects.find((x) => x.title === name);
    if (p) {
      setPanel(p);
      return;
    }
    close();
    window.location.hash = name.toLowerCase();
    document.getElementById(name.toLowerCase())?.scrollIntoView();
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div
        className="progress"
        style={{ transform: "scaleX(" + progress + ")" }}
      />
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Yash Rastogi home">
          <b>
            YR<span>/</span>
          </b>
          <span>Yash Rastogi</span>
        </a>
        <nav aria-label="Main" className={menu ? "open" : ""}>
          {nav.map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              aria-current={active === n.toLowerCase() ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button
            aria-label="Search portfolio"
            title="Search (Ctrl / Cmd + K)"
            onClick={() => setPanel("palette")}
          >
            <Command />
          </button>
          <button
            aria-label={light ? "Use dark theme" : "Use light theme"}
            onClick={() => setLight(!light)}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="nav-resume" href={person.resume} download>
            <Download />
            Résumé
          </a>
          <button
            className="mobile-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <Hero />
        <Projects open={setPanel} />
        <About />
        <Skills />
        <Background
          resume={() => setPanel("resume")}
          terminal={() => setPanel("terminal")}
        />
        <Contact />
      </main>
      <footer>
        <a className="brand" href="#home">
          <b>
            YR<span>/</span>
          </b>
          {person.name}
        </a>
        <span>
          <Code2 size={16} /> Greater Noida, India
        </span>
        <a href="#home">
          <ChevronUp size={16} />
          Back to top
        </a>
      <a href="/privacy/">Privacy policy</a><a href="/terms/">Terms and conditions</a></footer>
      <button
        className="ask"
        aria-label="Ask Yash’s Portfolio"
        title="Ask Yash’s Portfolio"
        onClick={() => setPanel("assistant")}
      >
        <MessageSquare size={18} />
        <span>Ask Yash’s Portfolio</span>
      </button>
      {panel && (
        <Dialog
          onClose={close}
          title={
            typeof panel === "object"
              ? panel.title
              : {
                  palette: "Search portfolio",
                  assistant: "Ask Yash’s Portfolio",
                  terminal: "Developer terminal",
                  resume: "Yash Rastogi · Résumé",
                }[panel]
          }
        >
          <Suspense fallback={<p>Loading…</p>}>
            {typeof panel === "object" ? (
              <Detail key={panel.title} project={panel} />
            ) : panel === "palette" ? (
              <Palette go={go} />
            ) : panel === "assistant" ? (
              <Assistant />
            ) : panel === "terminal" ? (
              <Shell />
            ) : (
              <>
                <object
                  data={person.resume}
                  type="application/pdf"
                  aria-label="Yash Rastogi’s résumé"
                >
                  <p>Open the PDF using the link below.</p>
                </object>
                <div className="actions">
                  <a className="button" href={person.resume}>
                    <ScanLine />
                    Open PDF
                  </a>
                  <a className="button" href={person.resume} download>
                    <Download />
                    Download PDF
                  </a>
                </div>
              </>
            )}
          </Suspense>
        </Dialog>
      )}
    </>
  );
}
