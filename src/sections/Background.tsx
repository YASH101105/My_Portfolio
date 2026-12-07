import { useState } from "react";
import {
  GraduationCap,
  Code2,
  Server,
  Database,
  Monitor,
  Workflow,
  Brain,
  Network,
  GitFork,
  Copy,
  Mail,
  MapPin,
  Terminal,
  Download,
  BookOpen,
} from "lucide-react";
import {
  person,
  skills,
  journey,
  achievements,
  projects,
} from "../data/portfolio";
import { useGithub } from "../hooks/useGithub";
import { mailto } from "../utils/answers";
const icons = [Code2, Server, Monitor, Database, Workflow, Brain, Network];
export function About() {
  return (
    <section id="about">
      <div className="eyebrow">
        <i />
        ABOUT
      </div>
      <div className="two-col">
        <h2>
          Behind the code<span>.</span>
        </h2>
        <div>
          <p className="intro">
            I’m a software engineering student in Greater Noida. Java is where I
            feel most at home.
          </p>
          <p>
            I use Spring Boot to build REST APIs, design PostgreSQL schemas and
            connect those services to React applications. I work through data
            structures in Java, then look for places to apply those ideas in my
            projects.
          </p>
          <p>
            My current experiments explore how local language models retrieve
            context and use tools.
          </p>
        </div>
      </div>
      <div className="stats">
        {[
          [person.solved, "LeetCode problems"],
          [String(projects.length).padStart(2, "0"), "Featured projects"],
          ["CSE (AI)", "B.Tech specialization"],
          ["2028", "Expected graduation"],
        ].map(([v, k]) => (
          <div key={k}>
            <strong>{v}</strong>
            <small>{k}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Skills() {
  return (
    <section id="skills">
      <div className="eyebrow">
        <i />
        SKILLS
      </div>
      <h2>
        Engineering toolkit<span>.</span>
      </h2>
      <div className="skill-grid">
        {Object.entries(skills).map(([group, tags], i) => {
          const Icon = icons[i];
          return (
            <details key={group} open={i < 3}>
              <summary>
                <Icon size={21} />
                {group}
              </summary>
              <div className="tags">
                {tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
export function Background({
  resume,
  terminal,
}: {
  resume: () => void;
  terminal: () => void;
}) {
  const { data, status } = useGithub();
  return (
    <>
      <section>
        <div className="eyebrow">
          <i />
          PROBLEM SOLVING
        </div>
        <div className="section-row">
          <h2>
            Practice in Java<span>.</span>
          </h2>
          <a href={person.github + "/DSA-WITH-JAVA"} className="textlink">
            <GitFork size={16} />
            DSA repository
          </a>
        </div>
        <p>
          {person.solved} LeetCode problems solved across three areas of
          practice.{" "}
          <a className="underline" href={person.leetcode}>
            View coding profile
          </a>
        </p>
        <div className="journey">
          {journey.map(([title, ...items]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="eyebrow">
          <i />
          EDUCATION
        </div>
        <div className="two-col">
          <h2>
            Education<span>.</span>
          </h2>
          <div className="timeline">
            <GraduationCap />
            <small>{person.batch}</small>
            <h3>{person.college}</h3>
            <p>{person.degree}</p>
            <p>CGPA · {person.cgpa}</p>
          </div>
        </div>
      </section>
      <section id="achievements">
        <div className="eyebrow">
          <i />
          ACHIEVEMENTS
        </div>
        <div className="two-col">
          <h2>
            Milestones<span>.</span>
          </h2>
          <ul className="milestones">
            {achievements.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
      <section>
        <div className="eyebrow">
          <i />
          OPEN SOURCE
        </div>
        <div className="section-row">
          <h2>
            On GitHub<span>.</span>
          </h2>
          <a className="textlink" href={person.github}>
            <GitFork size={16} />
            @YASH101105
          </a>
        </div>
        <p>{status}</p>
        {data && (
          <div>
            <p>
              {data.count} public repositories · {data.stars} total stars
            </p>
            <div className="tags">
              {data.languages.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
            <p>Latest event · {data.recent}</p>
          </div>
        )}
        <div className="actions">
          {projects
            .filter((p) => p.repo)
            .map((p) => (
              <a className="button" key={p.title} href={p.repo}>
                <GitFork size={16} />
                {p.title}
              </a>
            ))}
        </div>
      </section>
      <section id="resume">
        <div className="eyebrow">
          <i />
          RÉSUMÉ & TERMINAL
        </div>
        <div className="section-row">
          <h2>
            Take a closer look<span>.</span>
          </h2>
        </div>
        <div className="actions">
          <button className="button" onClick={resume}>
            <BookOpen />
            View résumé
          </button>
          <a className="button" download href={person.resume}>
            <Download />
            Download PDF
          </a>
          <button className="button" onClick={terminal}>
            <Terminal />
            Developer terminal
          </button>
        </div>
      </section>
    </>
  );
}
export function Contact() {
  const [msg, setMsg] = useState("");
  return (
    <section id="contact">
      <div className="eyebrow">
        <i />
        CONTACT
      </div>
      <div className="two-col">
        <div>
          <h2>
            Let’s work
            <br />
            together<span>.</span>
          </h2>
          <p>{person.available} and software engineering opportunities.</p>
          <p className="textlink">
            <MapPin size={15} />
            {person.location}
          </p>
          <p>
            <a href={"mailto:" + person.email}>{person.email}</a>{" "}
            <button
              aria-label="Copy email"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(person.email);
                  setMsg("Email address copied.");
                } catch {
                  setMsg("Select the email address to copy it.");
                }
              }}
            >
              <Copy size={15} />
            </button>
          </p>
          <div className="actions">
            <a href={person.github}>GitHub</a>
            <a href={person.linkedin}>LinkedIn</a>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            window.location.href = mailto(
              ...(["name", "email", "subject", "message"].map((k) =>
                String(f.get(k)),
              ) as [string, string, string, string]),
            );
            setMsg(
              "Finish sending in your email app. You can also email Yash directly.",
            );
          }}
        >
          <div className="pair">
            <label>
              Name
              <input required name="name" autoComplete="name" />
            </label>
            <label>
              Email
              <input required name="email" type="email" autoComplete="email" />
            </label>
          </div>
          <label>
            Subject
            <input required name="subject" />
          </label>
          <label>
            Message
            <textarea required name="message" rows={3} />
          </label>
          <button className="button primary">
            <Mail size={16} />
            Open email draft
          </button>
          <small>Opens your email app with these details filled in.</small>
        </form>
      </div>
      <p role="status">{msg}</p>
    </section>
  );
}
