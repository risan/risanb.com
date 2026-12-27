export const STATS_API = (import.meta.env.PUBLIC_STATS_API_URL || 'https://stats.risanb.com').replace(
  /\/$/,
  '',
);

export const STATS_SITE = 'risanb.com';

export interface PostStats {
  views?: number;
  likes?: number;
  /** Null when the tracker did not send the event. */
  id?: number | null;
}

interface Tracker {
  last?: Promise<PostStats | null>;
  like?: (
    count: number,
    options: { slug: string; keepalive?: boolean },
  ) => Promise<PostStats | null>;
}

declare global {
  interface Window {
    /** Set by the cf-analytics tracker (/script.js) that BaseLayout loads. */
    cfAnalytics?: Tracker;
    /** Set by the tracker of PagePatrol, which counts too for a test. Its numbers are never shown. */
    pagePatrol?: Tracker;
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

/** Never throws: an error of PagePatrol must not touch the likes that the page shows. */
async function copyLikes(slug: string, count: number, options: { keepalive?: boolean }) {
  try {
    await window.pagePatrol?.like?.(count, { slug, ...options });
  } catch {}
}

/**
 * Sends likes through the tracker, which knows whether the site owner ignores their own visits
 * (`?pagepulse=ignore`). It then sends nothing and answers with the current counts and `id: null`.
 * Resolves to null when the tracker is not there yet, or when the API is down or rejects the request.
 */
export async function postLikes(
  slug: string,
  count: number,
  options: { keepalive?: boolean } = {},
): Promise<PostStats | null> {
  const sent = window.cfAnalytics?.like?.(count, { slug, ...options });

  // Without the first tracker the caller tries again later, and PagePatrol would count the same likes twice.
  if (!sent) {
    return null;
  }

  void copyLikes(slug, count, options);

  return (await sent) ?? null;
}
