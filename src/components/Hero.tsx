import {
  MapPin,
  Download,
  GitFork,
  Linkedin,
  FolderOpen,
  ChevronsDown,
} from "lucide-react";
import { person } from "../data/portfolio";
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="status">
            <i />
            {person.available}
          </p>
          <p className="greeting">Hi, I’m</p>
          <h1>
            Yash Rastogi<span>.</span>
          </h1>
          <h2>Java backend developer</h2>
          <p className="hero-desc">{person.summary}</p>
          <div className="actions">
            <a className="button primary" href="#projects">
              <FolderOpen />
              Explore my projects
            </a>
            <a className="button" href={person.resume} download>
              <Download />
              Download résumé
            </a>
          </div>
          <div className="socials">
            <a href={person.github}>
              <GitFork />
              GitHub
            </a>
            <a href={person.linkedin}>
              <Linkedin />
              LinkedIn
            </a>
            <span>
              <MapPin />
              {person.location}
            </span>
          </div>
        </div>
        <figure className="project-preview"><img src="/gallery/discovery.webp" width="1440" height="847" alt="CineMatch film catalog with movie posters, ratings and favourites"/><figcaption>CineMatch AI · Movie discovery</figcaption></figure>
      </div>
      <a className="scroll" href="#projects">
        <ChevronsDown size={16} />
        Scroll to explore
      </a>
    </section>
  );
}
