import { useState } from "react";
import {
  Layers,
  SlidersHorizontal,
  Plus,
  GitFork,
  ExternalLink,
} from "lucide-react";
import { projects } from "../data/portfolio";
import type { Project } from "../types/portfolio";
export function Detail({ project: p }: { project: Project }) {
  const [node, setNode] = useState(0);
  return (
    <>
      <p className="kicker">{p.status}</p>
      <p>{p.description}</p>
      <div className="tags">
        {p.stack.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <h3>{p.art === "sanskriti" ? "Project scope" : "Key features"}</h3>
      <ul>
        {p.features.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <h3>Engineering challenge</h3>
      <p>{p.challenge}</p>
      <h3>Explore the architecture</h3>
      <div className="node-list">
        {p.nodes.map(([name], i) => (
          <button
            className={i === node ? "selected" : ""}
            aria-pressed={i === node}
            key={name}
            onClick={() => setNode(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="node-note" aria-live="polite">
        {p.nodes[node][1]}
      </p>
      {p.gallery?.map(({ src, caption }) => (
        <figure key={src}>
          <img loading="lazy" src={src} alt={p.title + " · " + caption} />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
      <div className="actions">
        {p.repo && (
          <a className="button" href={p.repo}>
            <GitFork size={16} />
            Repository
          </a>
        )}
        {p.demo && (
          <a className="button" href={p.demo}>
            <ExternalLink size={16} />
            Sample-data demo
          </a>
        )}
      </div>
    </>
  );
}
export default function Projects({ open }: { open: (p: Project) => void }) {
  const [filter, setFilter] = useState("All");
  return (
    <section id="projects">
      <div className="eyebrow">
        <i />
        PROJECTS
      </div>
      <div className="section-row">
        <h2>
          Selected work<span>.</span>
        </h2>
        <div className="filters" aria-label="Filter projects">
          <SlidersHorizontal size={14} />
          {["All", "Backend", "Full Stack", "AI"].map((x) => (
            <button
              key={x}
              aria-pressed={filter === x}
              onClick={() => setFilter(x)}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => filter === "All" || p.categories.includes(filter))
          .map((p) => (
            <article className="card" key={p.title}>
              <button
                className="cover"
                onClick={() => open(p)}
                aria-label={"Explore " + p.title}
              >
                <img
                  loading="lazy"
                  width="960"
                  height="468"
                  src={p.cover || "/art/" + p.art + ".webp"}
                  alt=""
                />
                <span className="cover-type">
                  <Layers size={13} />
                  {p.categories.join(" / ")}
                </span>
              </button>
              <div className="card-body">
                <p className="smallmono">{p.subtitle}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.stack.slice(0, 3).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <button className="case-btn" onClick={() => open(p)}>
                  Explore case study <Plus size={17} />
                </button>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
