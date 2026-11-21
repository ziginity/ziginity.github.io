import { notFound } from "next/navigation";

import { gameMetadata, getGame } from "@/lib/games";
import { isListed, withLiveLinks } from "@/lib/store-status";
import GameDetail from "@/components/game-detail";

const game = getGame("ring-a-ding");
const other = getGame("chess-bang");

export async function generateMetadata() {
  if (!(await isListed(game))) return { title: "Page not found" };
  return gameMetadata(await withLiveLinks(game));
}

export default async function RingADingPage() {
  // In review: the page stays "not found" until both stores list the game.
  if (!(await isListed(game))) notFound();
  return <GameDetail game={await withLiveLinks(game)} other={other} />;
}
