import { useEffect, useState } from "react";
type Summary = {
  count: number;
  stars: number;
  languages: string[];
  recent: string;
  updated: number;
};
const key = "yr-github-v1",
  ttl = 3600000;
function cached(): Summary | null {
  try {
    const x = JSON.parse(localStorage.getItem(key) || "null");
    return x &&
      Number.isFinite(x.count) &&
      Number.isFinite(x.stars) &&
      Array.isArray(x.languages) &&
      typeof x.recent === "string" &&
      Number.isFinite(x.updated)
      ? x
      : null;
  } catch {
    return null;
  }
}
export function useGithub() {
  const [data, setData] = useState<Summary | null>(cached),
    [status, setStatus] = useState("Loading public activity…");
  useEffect(() => {
    const old = cached();
    if (old && Date.now() - old.updated < ttl) {
      setStatus("Cached public activity");
      return;
    }
    const c = new AbortController();
    const timer = setTimeout(() => c.abort(), 10000);
    let mounted = true;
    async function get(path: string) {
      const res = await fetch(
        "https://api.github.com/users/YASH101105/" + path,
        { signal: c.signal },
      );
      if (!res.ok) throw Error();
      return res.json();
    }
    async function load() {
      type Repo = { stargazers_count: number; language: string | null };
      const repos: Repo[] = [];
      for (let page = 1; ; page++) {
        const batch: Repo[] = await get(
          "repos?type=owner&per_page=100&page=" + page,
        );
        repos.push(...batch);
        if (batch.length < 100) break;
      }
      const events: { repo: { name: string }; type: string }[] = await get(
        "events/public?per_page=1",
      ).catch(() => []);
      const x = {
        count: repos.length,
        stars: repos.reduce((n, r) => n + r.stargazers_count, 0),
        languages: [
          ...new Set(repos.flatMap((r) => (r.language ? [r.language] : []))),
        ],
        recent: events[0]
          ? events[0].type.replace(/Event$/, "") + " · " + events[0].repo.name
          : "No recent public event available",
        updated: Date.now(),
      };
      if (mounted) {
        setData(x);
        setStatus("Public activity");
        try {
          localStorage.setItem(key, JSON.stringify(x));
        } catch {
          /* Storage may be disabled. */
        }
      }
    }
    load()
      .catch(() => {
        if (mounted)
          setStatus(
            old
              ? "Showing the last cached snapshot"
              : "Public activity is temporarily unavailable.",
          );
      })
      .finally(() => clearTimeout(timer));
    return () => {
      mounted = false;
      c.abort();
      clearTimeout(timer);
    };
  }, []);
  return { data, status };
}
