# Yash Rastogi | Engineering Portfolio

Personal engineering portfolio showcasing Java backend, full-stack and AI projects, technical skills, education and achievements.

**[Live Portfolio — Visit Website](https://yash-portfolio-am6w5f8er-yash-378a.vercel.app)**

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · Motion · Lucide React

## Featured projects

| Project | Focus |
| --- | --- |
| [DistrictX](https://github.com/YASH101105/DistricX---Full-Stack) | Full-stack demo booking for movies, events, dining and sports, with transactional inventory, simulated checkout and QR tickets |
| [CineMatch AI](https://github.com/YASH101105/CineMatch-AI) | Movie discovery and recommendations using Spring Boot, PostgreSQL and TMDB |
| [InvestX](https://github.com/YASH101105/InvestX---Groww-Backend) | Educational stock trading simulator with virtual INR and simulated prices |
| Sanskriti Connect | SIH team design for cultural heritage discovery, including a proposed multilingual RAG assistant |

## Portfolio features

- Responsive layout, persistent light/dark theme and keyboard navigation.
- Interactive project case studies, architecture details and screenshot galleries.
- Public GitHub statistics with caching and graceful error handling.
- Command palette (Cmd/Ctrl+K), local keyword-based assistant and simulated terminal.
- Resume viewer and download, email-draft contact form, privacy and terms pages.

The assistant and terminal are local interactive features, not an external LLM or shell. No backend, database or API key is required to run the portfolio.

## Getting started

Requires Node.js 22.13 or later and npm.

```bash
git clone https://github.com/YASH101105/My_Portfolio.git
cd My_Portfolio
npm ci
npm run dev
```

Open http://localhost:5173.

## Quality checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

The production build is generated in `dist/`. Use `npm run preview` to preview it locally.

## Project structure

```text
src/
  components/   Interactive UI components
  data/         Portfolio content and project details
  hooks/        GitHub API integration
  pages/        Main portfolio page
  sections/     Projects, background and contact
  styles/       Responsive styling and themes
  types/        TypeScript models
  utils/        Assistant and terminal logic
public/         Images, screenshots, resume and policy pages
scripts/        SEO build utilities
tests/          Unit and browser tests
```

## Deployment

Vercel configuration is included. Use `npm ci` to install and `npm run build` to build, with `dist` as the output directory. Set `SITE_URL` to the verified canonical HTTPS origin for SEO generation.

## Connect

- [GitHub](https://github.com/YASH101105)
- [LinkedIn](https://www.linkedin.com/in/yash-rastogi101105/)

