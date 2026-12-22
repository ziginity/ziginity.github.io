import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { listedGames } from "@/lib/store-status";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const games = await listedGames();
  const paths = [
    "/",
    ...games.map((g) => `/${g.slug}/`),
    "/privacy-policy/",
    "/term-of-use/",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
