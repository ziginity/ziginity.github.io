import { games, type Game, type StoreLink } from "@/lib/games";

/*
 * Store buttons appear only once a listing is live. This runs at build time
 * (the site is a static export), and the deploy workflow rebuilds on a
 * schedule, so a game that passes review gets its buttons without a code
 * change. Visitors' browsers never contact the stores.
 *
 * Only a definite answer counts: Apple's lookup API returning no result, or
 * Google Play returning 404, means "not live yet". Anything else (timeouts,
 * 5xx, rate limits) is retried and then fails the build, so the deployed
 * site keeps its previous state instead of hiding buttons on a network blip.
 *
 * A game marked `hiddenUntilLive` is left out of the whole site (home, footer,
 * sitemap; its page renders as not found) until every one of its listings is
 * live. `PREVIEW_ALL_GAMES=1 pnpm dev` shows it anyway, for a local preview.
 *
 * An App Store link may give `bundleId` instead of an id in its href (an app
 * in review has no public URL yet): the lookup finds it by bundle id, and the
 * button uses the URL Apple returns.
 */

const ATTEMPTS = 3;
const TIMEOUT_MS = 15_000;

/** The link's live URL, or null while the listing is not out. */
async function check(link: StoreLink): Promise<string | null> {
  const url = new URL(link.href);

  if (url.hostname === "apps.apple.com") {
    const id = url.pathname.match(/\/id(\d+)/)?.[1];
    const query = id
      ? `id=${id}`
      : link.bundleId
        ? `bundleId=${encodeURIComponent(link.bundleId)}`
        : undefined;
    if (!query) throw new Error(`No App Store id or bundleId for ${link.href}`);
    const res = await fetch(
      `https://itunes.apple.com/lookup?${query}&country=us`,
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (!res.ok) throw new Error(`App Store lookup ${query}: HTTP ${res.status}`);
    const body = (await res.json()) as {
      resultCount: number;
      results: { trackViewUrl?: string }[];
    };
    if (body.resultCount === 0) return null;
    if (id) return link.href;
    const found = body.results[0]?.trackViewUrl;
    if (!found) throw new Error(`App Store lookup ${query}: no trackViewUrl`);
    // Drop Apple's tracking query (?uo=4).
    return found.split("?")[0];
  }

  if (url.hostname === "play.google.com") {
    const res = await fetch(link.href, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status === 404) return null;
    if (res.ok) return link.href;
    throw new Error(`Google Play ${link.href}: HTTP ${res.status}`);
  }

  // Not a store we know how to check: always show it.
  return link.href;
}

const cache = new Map<string, Promise<string | null>>();

/** The link's live URL, or null while it is not live. Cached per build. */
export function liveHref(link: StoreLink): Promise<string | null> {
  const key = `${link.href} ${link.bundleId ?? ""}`;
  let result = cache.get(key);
  if (!result) {
    result = (async () => {
      for (let attempt = 1; ; attempt++) {
        try {
          return await check(link);
        } catch (err) {
          if (attempt >= ATTEMPTS) throw err;
          await new Promise((r) => setTimeout(r, 1000 * attempt));
        }
      }
    })();
    cache.set(key, result);
  }
  return result;
}

/** The game with only the store links that are live right now. */
export async function withLiveLinks(game: Game): Promise<Game> {
  const hrefs = await Promise.all(game.links.map(liveHref));
  const links: StoreLink[] = game.links.flatMap((link, i) => {
    const href = hrefs[i];
    return href ? [{ label: link.label, href }] : [];
  });
  return { ...game, links };
}

/** Whether the game may appear on the site (see `hiddenUntilLive`). */
export async function isListed(game: Game): Promise<boolean> {
  if (!game.hiddenUntilLive || process.env.PREVIEW_ALL_GAMES) return true;
  const live = await withLiveLinks(game);
  return live.links.length === game.links.length;
}

/** The games the site shows right now, each with its live links only. */
export async function listedGames(): Promise<Game[]> {
  const listed = await Promise.all(games.map(isListed));
  return Promise.all(games.filter((_, i) => listed[i]).map(withLiveLinks));
}
