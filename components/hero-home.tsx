import ArtGlow from "@/components/art-glow";
import ShotCard from "@/components/shot-card";
import StoreLinks from "@/components/store-links";
import { getGame } from "@/lib/games";
import { withLiveLinks } from "@/lib/store-status";

/* Small proof points pulled from the game itself. */
const PROOF = [
  "160+ levels",
  "Play offline",
  "5 board skins",
  "4 challenge modes",
];

export default async function HeroHome() {
  // The hero sells Chess Bang (the game you can download today), so the
  // mockup shows only Chess Bang; The Mystical East appears in the Games list.
  const game = await withLiveLinks(getGame("chess-bang"));
  const [first, second] = game.hero;

  return (
    <section className="relative overflow-hidden">
      <ArtGlow
        images={game.glow ?? game.hero.map((s) => s.src)}
        className="bottom-[2%] left-1/2 h-[30rem] w-[min(48rem,110%)] -translate-x-1/2 md:h-[36rem]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-20 pt-32 text-center md:pb-28 md:pt-44">
          <p className="eyebrow animate-rise justify-center">{game.name}</p>

          <h1 className="animate-rise mt-6 text-5xl font-semibold tracking-[-0.03em] text-fg [animation-delay:80ms] md:text-7xl">
            Every piece is a bomb.
          </h1>

          <p className="animate-rise mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg/65 [animation-delay:160ms]">
            A chain-reaction chess puzzle. Place your pieces, fire one BANG, and
            watch the chain clear the board.
          </p>

          <div className="animate-rise mt-10 flex justify-center [animation-delay:240ms]">
            <StoreLinks links={game.links} className="justify-center" />
          </div>

          <ul className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] text-fg/65 [animation-delay:320ms]">
            {PROOF.map((item, i) => (
              <li key={item} className="flex items-center gap-3">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-fg/25"
                  />
                )}
                {item}
              </li>
            ))}
          </ul>

          <div className="animate-rise-sm mt-16 flex items-start justify-center gap-4 [animation-delay:360ms] sm:gap-8 md:mt-20">
            <ShotCard
              src={first.src}
              alt={first.alt}
              priority
              className="w-[42%] max-w-[260px] animate-float-slow"
            />
            <ShotCard
              src={second.src}
              alt={second.alt}
              priority
              className="w-[42%] max-w-[260px] animate-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
