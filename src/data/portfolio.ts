import type { Project } from "../types/portfolio";
export const person = {
  name: "Yash Rastogi",
  leetcode: "https://leetcode.com/u/yashrastogiyash10/",
  title:
    "Software Engineer | Java Backend Developer | AI Engineering Enthusiast",
  email: "rastogiy60@gmail.com",
  location: "Greater Noida, India",
  github: "https://github.com/YASH101105",
  linkedin: "https://www.linkedin.com/in/yash-rastogi101105",
  resume: "/Yash-Rastogi-Resume.pdf",
  college: "Galgotias College of Engineering and Technology",
  degree:
    "B.Tech in Computer Science and Engineering (Artificial Intelligence)",
  batch: "2024–2028",
  cgpa: "Approximately 7.5",
  available: "Open to internships",
  solved: "200+",
  summary:
    "I build REST APIs with Spring Boot and PostgreSQL. In InvestX, those services match simulated orders and update virtual wallets. In CineMatch, they power movie search and related-film recommendations.",
};
export const roles = [
  "Java Backend Developer",
  "Software Engineering Student",
  "Generative AI Enthusiast",
  "Problem Solver",
  "Aspiring AI Engineer",
];
export const nav = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Achievements",
  "Contact",
];
export const skills: Record<string, string[]> = {
  Programming: ["Java", "SQL", "Python (learning)"],
  Backend: [
    "Spring Boot",
    "Spring Data JPA",
    "Spring Security",
    "REST APIs",
    "Hibernate",
    "JWT authentication",
    "Microservices fundamentals",
  ],
  Frontend: ["React", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
  Databases: ["PostgreSQL", "Relational database design"],
  "Developer tools": [
    "Git",
    "GitHub",
    "Docker",
    "Maven",
    "VS Code",
    "IntelliJ IDEA",
    "Postman",
  ],
  "AI · currently learning": [
    "Generative AI",
    "Large language models",
    "LangChain",
    "Ollama",
    "Prompt engineering",
    "RAG",
    "AI agents",
    "Agentic AI",
  ],
  "Computer science": [
    "Data structures and algorithms",
    "Object-oriented programming",
    "DBMS",
    "Operating systems",
    "Computer networks",
    "Problem solving",
  ],
};
export const achievements = [
  "Solved 200+ problems on LeetCode",
  "Qualified for Round 2 of Adobe University Hackathon 2026",
  "Participated in a Smart India Hackathon 2026 project",
];
export const journey = [
  ["Foundations", "Arrays and strings", "Binary search", "Recursion"],
  ["Structures", "Linked lists", "Trees", "Graphs"],
  ["Strategies", "Sliding window", "Greedy algorithms", "Dynamic programming"],
];
export const projects: Project[] = [
  {
    title: "DistrictX",
    subtitle: "Entertainment & experience booking",
    description:
      "A full-stack demo for movies, events, restaurant tables and sports courts, with a District-inspired dark interface, interactive cinema previews and a transactional booking engine. Built with free tools; payments and tickets are simulated.",
    art: "districtx",
    cover: "/gallery/districtx/discovery.jpg",
    categories: ["Backend", "Full Stack"],
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Spring Security",
      "Flyway",
      "Three.js",
      "Server-Sent Events",
      "Redis (optional)",
      "PDFBox",
      "ZXing",
    ],
    status: "Integration-tested demo · runs locally without Docker",
    repo: "https://github.com/YASH101105/DistricX---Full-Stack",
    features: [
      "City/category discovery across 20 city choices, with demo inventory in 10 cities and a separate directory of 46 sourced public cinemas",
      "Movie seat maps and a procedural 360° auditorium preview, event admissions, dining tables and sports slots",
      "Expiring holds, live availability refresh, server-priced simulated checkout, coupons, demo gift credit and refunds",
      "QR/PDF demo tickets, venue-scoped single-use admission, in-app notifications and a durable local notification outbox",
      "Verified accounts, owner-scoped manager dashboards, venue/menu controls, admin/support tools and audit records",
      "Tested concurrent bookings, cross-instance idempotency, restart recovery and database backup/restore; no live theatre feed or commercial admission",
    ],
    challenge:
      "Two customers can request the same seat or court through different API instances. PostgreSQL transactions and advisory locks protect availability, while idempotency keys prevent duplicate bookings and refunds. Tests against two independent Java processes verified one winner for competing holds and preserved confirmed seats after a restart. This establishes correctness, not a large-scale throughput claim.",
    nodes: [
      ["React client", "City discovery, date and seat selection, accessible forms and a Three.js auditorium preview share the dark booking interface."],
      ["Spring Boot API", "Validates identity, role, ownership, booking mode and server-calculated prices. Unsupported commercial modes are rejected."],
      ["PostgreSQL", "Owns inventory, expiring holds, confirmed bookings and simulated refunds. Constraints prevent overlapping resource schedules."],
      ["Realtime availability", "Server-Sent Events and polling refresh inventory. Optional Redis distributes hints; booking correctness does not depend on it."],
      ["Tickets & outbox", "ZXing and PDFBox generate demo QR tickets. Assigned verifiers check status and redeem once; an outbox persists local notifications."],
    ],
    gallery: [
      { src: "/gallery/districtx/discovery.jpg", caption: "Saved development screenshot · dark discovery homepage with movies, events, dining and sports" },
      { src: "/gallery/districtx/seating.jpg", caption: "Saved development screenshot · cinema seat selection and price breakdown using demo inventory" },
      { src: "/gallery/districtx/cinema360.jpg", caption: "Saved development screenshot · mobile 360° procedural auditorium preview and seat reservation" },
      { src: "/gallery/districtx/directory.jpg", caption: "Saved development screenshot · sourced Greater Noida cinema directory, separate from demo show inventory" },
    ],
  },
  {
    title: "InvestX",
    subtitle: "Stock trading simulator",
    description:
      "An educational trading system for exploring how orders, wallets and portfolios interact using simulated prices and virtual INR.",
    art: "investx",
    gallery: [
      { src: "/gallery/research.webp", caption: "Market research dashboard" },
      { src: "/gallery/stock-chart.webp", caption: "TCS candlestick chart" },
      { src: "/gallery/trading.webp", caption: "Practice trading desk" },
      { src: "/gallery/holdings.webp", caption: "Portfolio value and holdings" },
    ],
    categories: ["Backend", "Full Stack"],
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Spring Security",
      "Hibernate",
      "Redux Toolkit",
      "WebSockets",
      "Flyway",
      "TradingView Lightweight Charts",
    ],
    repo: "https://github.com/YASH101105/InvestX---Groww-Backend",
    status: "Verified implementation",
    features: [
      "Virtual wallets, holdings and profit/loss tracking",
      "Market, limit and stop-loss sell orders",
      "Watchlists, transaction history and account administration",
      "Simulated mutual funds and monthly SIPs",
    ],
    challenge:
      "How should a matching engine handle two buyers competing for one order? The design couples price-time priority with transactional reservations. Idempotency protects a retried request from placing a second order.",
    nodes: [
      ["React client", "Redux tracks portfolio views, orders and quotes."],
      [
        "REST + security",
        "Authenticated requests carry order intent to the Java service.",
      ],
      [
        "Matching engine",
        "The design prioritizes price, then time, and accounts for partial fills.",
      ],
      [
        "PostgreSQL",
        "A transaction groups balance, position and order updates.",
      ],
      [
        "WebSockets",
        "A separate stream delivers simulated quote updates to the client.",
      ],
    ],
  },
  {
    title: "CineMatch AI",
    subtitle: "Movie discovery platform",
    description:
      "A full-stack movie explorer that connects title searches, genre browsing and related-film recommendations through a Java API.",
    art: "cinematch",
    categories: ["Backend", "Full Stack"],
    stack: [
      "Java",
      "Spring Boot",
      "React",
      "Spring Data JPA",
      "PostgreSQL",
      "TMDB API",
    ],
    gallery: [
      { src: "/gallery/discovery.webp", caption: "Film discovery" },
      { src: "/gallery/trending.webp", caption: "Trending films" },
      { src: "/gallery/film-details.webp", caption: "Featured film details" },
      { src: "/gallery/movie-night.webp", caption: "Watchlist, film stills and ratings" },
      { src: "/gallery/members.webp", caption: "Film club registration" },
    ],
    demo: "https://raw.githack.com/YASH101105/CineMatch-AI/gh-pages/index.html",
    status: "Public repository",
    features: [
      "Title search and film details",
      "Genre discovery and trending titles",
      "TMDB recommendations for a selected movie",
    ],
    challenge:
      "The browser needs movie data without access to the TMDB token. Spring Boot owns the external requests and exposes endpoints the React interface can call.",
    repo: "https://github.com/YASH101105/CineMatch-AI",
    nodes: [
      ["React client", "Search for a title and select a movie."],
      [
        "Spring Boot",
        "REST endpoints handle search, details and recommendations.",
      ],
      ["TMDB", "Supplies movie metadata and related titles."],
      ["PostgreSQL", "Spring Data JPA persists application records."],
    ],
  },
  {
    title: "Sanskriti Connect",
    subtitle: "Cultural heritage discovery",
    description:
      "A Smart India Hackathon 2026 team project exploring how people can find nearby heritage sites, local artists and cultural events.",
    art: "sanskriti",
    categories: ["Full Stack", "AI"],
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "REST APIs",
      "JWT",
      "RAG (proposed)",
    ],
    status: "Hackathon design · proposed features",
    features: [
      "Map-based heritage exploration and location filters",
      "Cultural events, artist discovery and community contributions",
      "Educational quizzes and a proposed multilingual heritage assistant",
    ],
    challenge:
      "A heritage guide needs traceable sources across languages. The proposed assistant retrieves official heritage material before composing an answer.",
    nodes: [
      [
        "Explorer",
        "Proposed map and list views surface nearby heritage sites.",
      ],
      [
        "REST services",
        "The team designed APIs for sites, events and user roles.",
      ],
      [
        "PostgreSQL",
        "The proposed schema relates places, events and contributors.",
      ],
      [
        "RAG assistant",
        "Proposed multilingual answers grounded in heritage references.",
      ],
    ],
  },
];
export const layers = [
  ["API", "Interfaces", "Requests enter through a defined contract."],
  ["DATA", "Persistence", "Transactions keep related changes consistent."],
  ["AI", "Intelligence", "Retrieved context grounds model responses."],
];
