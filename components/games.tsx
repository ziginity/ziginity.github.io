import Image from "next/image";
import Link from "next/link";

import type { Game } from "@/lib/games";
import { listedGames } from "@/lib/store-status";

const SHOT =
  "rounded-[16px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_16px_40px_-16px_rgba(0,0,0,0.3)] transition duration-500 ease-out group-hover:-translate-y-2";

function SectionHead({ title, line }: { title: string; line: string }) {
  return (
    <div
      className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
      data-aos="fade-up"
    >
      <h2 className="text-4xl font-semibold tracking-[-0.02em] text-fg md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-fg/60 md:text-xl">
        {line}
      </p>
    </div>
  );
}

/* A game tile, after Apple's product tiles: icon, name, one line, a single
   pill, and the screenshots rising from the bottom edge. */
function GameTile({ game, delay }: { game: Game; delay: number }) {
  return (
    <Link
      href={`/${game.slug}/`}
      className="group block"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="surface flex h-full flex-col items-center overflow-hidden rounded-[32px] px-6 pt-12 text-center md:pt-14">
        <Image
          src={game.icon}
          alt=""
          width={64}
          height={64}
          className="h-16 w-16 rounded-[16px] ring-[0.5px] ring-fg/15"
        />
        <p className="mt-5 text-[15px] font-medium text-fg/55">{game.tag}</p>
        <h3 className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-fg">
          {game.name}
        </h3>
        <p className="mt-2 text-[17px] text-fg/65">
          {game.links.length ? game.subtitle : "Coming soon"}
        </p>
        <span className="btn-sm btn-primary mt-6">Learn more</span>

        {game.landscape ? (
          // Wide shots stacked, sized so the pair stands as tall as the
          // portrait pairs in the other tiles.
          <div className="mt-auto flex w-full flex-col items-center gap-3 pb-8 pt-10 sm:gap-4 md:pb-10">
            {game.hero.map((shot) => (
              <Image
                key={shot.alt}
                src={shot.src}
                alt=""
                className={`w-[70%] max-w-[320px] ${SHOT}`}
              />
            ))}
          </div>
        ) : (
          <div className="mt-auto flex w-full items-end justify-center gap-3 pb-8 pt-10 sm:gap-4 md:pb-10">
            {game.hero.map((shot) => (
              <Image
                key={shot.alt}
                src={shot.src}
                alt=""
                className={`w-[44%] max-w-[200px] ${SHOT}`}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

/* An app gets one wide tile: words on one half, a large shot on the other,
   the two halves the same width. */
function AppTile({ app }: { app: Game }) {
  const [shot] = app.hero;
  return (
    <Link href={`/${app.slug}/`} className="group block" data-aos="fade-up">
      <div className="surface grid items-center gap-10 overflow-hidden rounded-[32px] px-6 py-12 text-center md:px-12 md:py-14 lg:grid-cols-2 lg:text-left">
        <div className="flex flex-col items-center lg:items-start">
          <Image
            src={app.icon}
            alt=""
            width={64}
            height={64}
            className="h-16 w-16 rounded-[16px] ring-[0.5px] ring-fg/15"
          />
          <p className="mt-5 text-[15px] font-medium text-fg/55">{app.tag}</p>
          <h3 className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-fg md:text-[34px]">
            {app.name}
          </h3>
          <p className="mt-3 max-w-md text-[17px] leading-relaxed text-fg/65">
            {app.links.length ? app.short : "Coming soon"}
          </p>
          <span className="btn-sm btn-primary mt-6">Learn more</span>
        </div>
        <Image
          src={shot.src}
          alt=""
          className={`w-full ${app.landscape ? "" : "mx-auto max-w-[260px]"} ${SHOT}`}
        />
      </div>
    </Link>
  );
}

export default async function Games() {
  const list = await listedGames();
  const games = list.filter((g) => g.kind !== "app");
  const apps = list.filter((g) => g.kind === "app");

  // Just the two Chess Bang games while any other game is hidden.
  const chessOnly = games.length === 2;
  const has = (slug: string) => games.some((g) => g.slug === slug);
  const lines = [
    "Chess pieces that are bombs.",
    has("ring-a-ding") && "A ring where every tap is a note.",
    has("moonswing") && "A Moon you swing like a wrecking ball.",
  ].filter(Boolean);

  return (
    <>
      <section id="games" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-20 md:py-28">
            <SectionHead
              title={chessOnly ? "Two boards, one idea." : "Games"}
              line={
                chessOnly
                  ? "Both games turn chess pieces into bombs. Same rule, two completely different moods."
                  : `${lines.join(" ")} Each built around one twist.`
              }
            />

            <div
              className={`grid gap-4 lg:gap-5 ${
                // 3 → one row of three; 2 or 4 → rows of two.
                games.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {games.map((game, i) => (
                <GameTile key={game.slug} game={game} delay={(i % 2) * 80} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {apps.length > 0 && (
        <section id="apps" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="pb-20 md:pb-28">
              <SectionHead
                title="Apps"
                line="The same care, put into learning to play."
              />
              <div className="grid gap-4 lg:gap-5">
                {apps.map((app) => (
                  <AppTile key={app.slug} app={app} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
