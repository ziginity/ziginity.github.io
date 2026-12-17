import Image from "next/image";
import Link from "next/link";

import ArtGlow from "@/components/art-glow";
import { BrandMark } from "@/components/ui/logo";
import { listedGames } from "@/lib/store-status";

/*
 * The studio's front door: the mark, one line on what Ziginity makes, a glass
 * dock with every title's icon, and a symmetric fan of portrait shots (Chess
 * Bang in the middle, two other portrait games either side).
 */
export default async function HeroHome() {
  const list = await listedGames();
  const hasApps = list.some((g) => g.kind === "app");

  const portrait = list.filter((g) => !g.landscape);
  const center = portrait.find((g) => g.slug === "chess-bang") ?? portrait[0];
  const sides = portrait.filter((g) => g !== center).slice(0, 2);
  // A fan needs both sides; with one other game, show the center alone.
  const fan =
    sides.length === 2
      ? [
          { game: sides[0], side: "left" as const },
          { game: center, side: "center" as const },
          { game: sides[1], side: "right" as const },
        ]
      : [{ game: center, side: "center" as const }];

  return (
    <section className="relative overflow-hidden">
      <ArtGlow
        images={fan.map(({ game }) => game.hero[0].src)}
        className="bottom-[4%] left-1/2 h-[26rem] w-[min(60rem,120%)] -translate-x-1/2 md:h-[32rem]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-20 pt-32 text-center md:pb-28 md:pt-40">
          <BrandMark className="animate-rise mx-auto size-14 text-[#0891b2] md:size-16" />

          <h1 className="animate-rise mx-auto mt-8 max-w-3xl text-5xl font-semibold tracking-[-0.03em] text-fg [animation-delay:80ms] md:text-7xl">
            Small games, one big idea each.
          </h1>

          <p className="animate-rise mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg/65 [animation-delay:160ms] md:text-xl">
            {hasApps
              ? "Ziginity is an independent studio. Calm games you can play offline, and an app that listens while you learn to play."
              : "Ziginity is an independent studio. Calm games you can play offline, each built around one twist nobody saw coming."}
          </p>

          {/* Icon dock: every title, one tap away. */}
          <nav
            aria-label="Games and apps"
            className="animate-rise mt-10 flex justify-center [animation-delay:240ms]"
          >
            <ul className="glass flex items-center gap-2 rounded-[28px] p-2 sm:gap-3 sm:p-2.5">
              {list.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={`/${game.slug}/`}
                    title={game.shortName}
                    className="group block rounded-[18px] p-1 transition hover:bg-white/60"
                  >
                    <Image
                      src={game.icon}
                      alt={game.shortName}
                      width={56}
                      height={56}
                      className="size-12 rounded-[14px] ring-[0.5px] ring-fg/15 transition duration-300 group-hover:-translate-y-1 sm:size-14"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Fan of shots: symmetric around the middle card. */}
          <div className="animate-rise-sm mt-16 flex items-end justify-center [animation-delay:320ms] md:mt-20">
            {fan.map(({ game, side }) => {
              const shot = game.hero[0];
              const place =
                side === "center"
                  ? "z-10 w-[38%] max-w-[270px] animate-float-slow"
                  : side === "left"
                    ? "-mr-[6%] mb-6 w-[31%] max-w-[220px] -rotate-6"
                    : "-ml-[6%] mb-6 w-[31%] max-w-[220px] rotate-6";
              return (
                <Link
                  key={game.slug}
                  href={`/${game.slug}/`}
                  aria-label={game.name}
                  className={`group block ${place}`}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    priority
                    className="block w-full rounded-[18px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_30px_60px_-24px_rgba(0,0,0,0.4)] transition duration-500 ease-out group-hover:-translate-y-2 sm:rounded-[26px]"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
