import { useEffect, useState } from "react";

// Public GitHub repository metadata; no tokens. Successful responses are cached
// briefly to limit unauthenticated API calls (60/hour per IP).
const CACHE_TTL = 5 * 60 * 1000;
const CACHE_PREFIX = "mihir-portfolio-stars:";

interface StarData {
  count: number;
  at: number;
}

function readCache(repo: string): StarData | null {
  try {
    const value = JSON.parse(localStorage.getItem(CACHE_PREFIX + repo) ?? "");
    return Number.isInteger(value?.count) && Number.isFinite(value?.at)
      ? value
      : null;
  } catch {
    return null;
  }
}

function writeCache(repo: string, value: StarData) {
  try {
    localStorage.setItem(CACHE_PREFIX + repo, JSON.stringify(value));
  } catch {
    // Storage unavailable (private mode, blocked site data); skip caching.
  }
}

export function StarCount({ repo }: { repo: string }) {
  const [data, setData] = useState<StarData | null>(null);
  const [stale, setStale] = useState(false);

  useEffect(() => {
    const cached = readCache(repo);
    if (cached && Date.now() - cached.at < CACHE_TTL) {
      setData(cached);
      return;
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub API unavailable");
        return response.json();
      })
      .then(({ stargazers_count: count }) => {
        if (!Number.isInteger(count) || count < 0) throw new Error("Bad count");
        const value = { count, at: Date.now() };
        writeCache(repo, value);
        setData(value);
      })
      .catch(() => {
        // Fall back to an expired cached count; with none, omit the badge.
        if (cached) {
          setData(cached);
          setStale(true);
        }
      })
      .finally(() => clearTimeout(timeout));
    return () => controller.abort();
  }, [repo]);

  if (!data) return null;

  return (
    <a
      className="star-count"
      href={`https://github.com/${repo}`}
      target="_blank"
      rel="noopener noreferrer"
      data-cached={stale}
      aria-label={`${data.count} GitHub stars${stale ? ", cached count" : ""} — view repository`}
      title={`${stale ? "Cached GitHub" : "GitHub"} star count · fetched ${new Date(data.at).toLocaleString()}`}
    >
      <span className="star-icon" aria-hidden="true">
        ★
      </span>
      <span className="star-value">
        {new Intl.NumberFormat().format(data.count)}
      </span>
    </a>
  );
}
