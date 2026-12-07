import { useState, type FormEvent } from "react";
import { Search, CornerDownLeft, Terminal, Send } from "lucide-react";
import { person, projects, skills, nav } from "../data/portfolio";
import { answer, command } from "../utils/answers";
export function Palette({ go }: { go: (name: string) => void }) {
  const [q, setQ] = useState("");
  const items = [
    ...nav.map((n) => ({ n, d: "Section", target: n })),
    ...projects.map((p) => ({ n: p.title, d: "Case study", target: p.title })),
    ...Object.entries(skills).flatMap(([group, list]) =>
      list.map((n) => ({ n, d: group, target: "Skills" })),
    ),
  ]
    .filter((i) => i.n.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 10);
  return (
    <>
      <label className="fieldicon">
        <Search />
        <input
          autoFocus
          aria-label="Search the portfolio"
          placeholder="Search sections, skills or projects…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && items[0]) go(items[0].target);
          }}
        />
      </label>
      <div className="results">
        {items.map((i) => (
          <button key={i.n} onClick={() => go(i.target)}>
            {i.n}
            <small>{i.d}</small>
          </button>
        ))}
        {!items.length && <p>No matches for “{q}”.</p>}
      </div>
    </>
  );
}
export function Assistant() {
  const [q, setQ] = useState(""),
    [response, setResponse] = useState("");
  const ask = (v: string) => {
    if (v.trim()) {
      setQ(v);
      setResponse(answer(v));
    }
  };
  return (
    <>
      <p>A local, keyword-based guide to Yash’s portfolio.</p>
      <div className="node-list">
        {[
          "What is InvestX?",
          "Available for internships?",
          "What AI tools is he learning?",
          "Strongest language?",
          "How can I contact him?",
        ].map((s) => (
          <button key={s} onClick={() => ask(s)}>
            {s}
          </button>
        ))}
      </div>
      <form
        className="inline-form"
        onSubmit={(e) => {
          e.preventDefault();
          ask(q);
        }}
      >
        <input
          aria-label="Your question"
          placeholder="Ask about the portfolio"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button aria-label="Ask question">
          <Send size={18} />
        </button>
      </form>
      {response && (
        <p className="node-note" aria-live="polite">
          {response}
        </p>
      )}
    </>
  );
}
export function Shell() {
  const [history, setHistory] = useState<string[]>([]),
    [logs, setLogs] = useState<string[]>([
      "Type help to list portfolio commands.",
    ]),
    [input, setInput] = useState(""),
    [index, setIndex] = useState(0);
  function run(e: FormEvent) {
    e.preventDefault();
    const v = input.trim();
    if (!v) return;
    setHistory([...history, v]);
    setIndex(history.length + 1);
    setLogs(v.toLowerCase() === "clear" ? [] : [...logs, "$ " + v, command(v)]);
    setInput("");
  }
  return (
    <>
      <div className="console" role="log">
        {logs.map((x, i) => (
          <div key={i}>
            {x === person.resume ? (
              <a href={x} download>
                Download résumé
              </a>
            ) : (
              x
            )}
          </div>
        ))}
      </div>
      <form onSubmit={run} className="fieldicon">
        <Terminal size={18} />
        <input
          placeholder="help"
          aria-label="Portfolio command"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              const next = Math.max(
                0,
                Math.min(
                  history.length,
                  index + (e.key === "ArrowUp" ? -1 : 1),
                ),
              );
              setIndex(next);
              setInput(history[next] || "");
            }
          }}
        />
        <button aria-label="Run command">
          <CornerDownLeft size={18} />
        </button>
      </form>
    </>
  );
}
