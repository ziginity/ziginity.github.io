import { gameMetadata, getGame } from "@/lib/games";
import { withLiveLinks } from "@/lib/store-status";
import GameDetail from "@/components/game-detail";

const game = getGame("hello-melodica");

export async function generateMetadata() {
  return gameMetadata(await withLiveLinks(game));
}

export default async function HelloMelodicaPage() {
  return <GameDetail game={await withLiveLinks(game)} />;
}
