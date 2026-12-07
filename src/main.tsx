import { createRoot } from "react-dom/client";
import Portfolio from "./pages/Portfolio";
import "./styles/site.css";
createRoot(document.getElementById("root")!).render(
  location.pathname === "/" || location.pathname === "/index.html" ? (
    <Portfolio />
  ) : (
    <main className="missing">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <a className="button primary" href="/">
        Return to portfolio
      </a>
    </main>
  ),
);
