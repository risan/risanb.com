export const STATS_API = (import.meta.env.PUBLIC_STATS_API_URL || 'https://stats.risanb.com').replace(
  /\/$/,
  '',
);

export const STATS_SITE = 'risanb.com';

export interface PostStats {
  views?: number;
  likes?: number;
}

declare global {
  interface Window {
    /** Set by the cf-analytics tracker (/script.js) that BaseLayout loads. */
    cfAnalytics?: { last?: Promise<PostStats | null> };
  }
}

const statsBySlug = new Map<string, Promise<PostStats | null>>();

async function requestJson(path: string, init?: RequestInit): Promise<PostStats | null> {
  try {
    const response = await fetch(`${STATS_API}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...init?.headers },
    });

    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

/** The like and view counters on a post page both need this; share one request. */
export function fetchStats(slug: string): Promise<PostStats | null> {
  let stats = statsBySlug.get(slug);

  if (!stats) {
    const query = new URLSearchParams({ site: STATS_SITE, slug });
    stats = requestJson(`/api/v1/stats?${query}`);
    statsBySlug.set(slug, stats);
  }

  return stats;
}

/**
 * Resolves with the counts the tracker got back when it recorded this page view.
 * Never resolves when the tracker is blocked, so the counter stays hidden.
 */
export function pageviewStats(): Promise<PostStats | null> {
  const last = window.cfAnalytics?.last;

  if (last) {
    return last;
  }

  return new Promise((resolve) => {
    document.addEventListener(
      'cf-analytics:pageview',
      (event) => resolve((event as CustomEvent<PostStats | null>).detail),
      { once: true },
    );
  });
}

/** The site owner turns this on in their own browser by opening any page with `?pagepulse=ignore`. */
export function ignoresOwnVisits(): boolean {
  try {
    return localStorage.getItem('pagepulse') === 'ignore';
  } catch {
    return false;
  }
}

/** Resolves to null when the API is down or rejects the request. */
export function postLikes(
  slug: string,
  count: number,
  options: { keepalive?: boolean } = {},
): Promise<PostStats | null> {
  return requestJson('/api/v1/likes', {
    method: 'POST',
    // text/plain skips the CORS preflight; the API parses the body as JSON anyway.
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ site: STATS_SITE, slug, path: window.location.pathname, count }),
    keepalive: options.keepalive ?? false,
  });
}
