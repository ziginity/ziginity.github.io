import { listedGames } from "@/lib/store-status";
import Showcase from "./showcase";
import StudioLinks from "./studio-links";

export default async function HeroHome() {
  const games = await listedGames();
  return (
    <section className="spotlight overflow-hidden">
      <Showcase
        items={games.map(
          ({
            kind,
            slug,
            name,
            icon,
            hero,
            landscape,
            trailer,
            demo,
          }) => ({
            kind,
            slug,
            name,
            icon,
            shot: hero[0],
            landscape,
            video: trailer?.id,
            vertical: trailer?.vertical,
            demo,
          }),
        )}
      />
      <StudioLinks className="platforms" />
    </section>
  );
}
