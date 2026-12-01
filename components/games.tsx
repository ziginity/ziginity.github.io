import Image from "next/image";
import Link from "next/link";

import { listedGames } from "@/lib/store-status";

/* One tile per game, laid out like Apple's product tiles: name, one line,
   a single pill, and the screenshots shown whole at the bottom. All tiles
   sit in one row at the same size. */
export default async function Games() {
  const list = await listedGames();
  // Just the two Chess Bang games while any other game is hidden.
  const chessOnly = list.length === 2;
  const has = (slug: string) => list.some((g) => g.slug === slug);
  const lines = [
    "Chess pieces that are bombs.",
    has("ring-a-ding") && "A ring where every tap is a note.",
    has("moonswing") && "A Moon you swing like a wrecking ball.",
  ].filter(Boolean);

  return (
    <section id="games" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-20 md:py-28">
          <div
            className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-4xl font-semibold tracking-[-0.02em] text-fg md:text-5xl">
              {chessOnly ? "Two boards, one idea." : "One twist each."}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-fg/60 md:text-xl">
              {chessOnly
                ? "Both games turn chess pieces into bombs. Same rule, two completely different moods."
                : `${lines.join(" ")} Small games, each built around one idea.`}
            </p>
          </div>

          <div
            className={`grid gap-4 lg:gap-5 ${
              // 3 → one row of three; 2 or 4 → rows of two.
              list.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            }`}
          >
            {list.map((game, i) => (
              <Link
                key={game.slug}
                href={`/${game.slug}/`}
                className="group block"
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="surface flex h-full flex-col items-center rounded-[32px] px-6 pb-8 pt-12 text-center md:pb-10 md:pt-14">
                  <Image
                    src={game.icon}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-[16px] ring-[0.5px] ring-fg/15"
                  />
                  <p className="mt-5 text-[15px] font-medium text-fg/55">
                    {game.tag}
                  </p>
                  <h3 className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.02em] text-fg">
                    {game.name}
                  </h3>
                  <p className="mt-2 text-[17px] text-fg/65">
                    {game.links.length ? game.subtitle : "Coming soon"}
                  </p>
                  <span className="btn-sm btn-primary mt-6">Learn more</span>

                  {game.landscape ? (
                    // Wide shots stacked, sized so the pair stands as tall as
                    // the portrait pairs in the other tiles.
                    <div className="mt-auto flex w-full flex-col items-center gap-3 pt-10 sm:gap-4">
                      {game.hero.map((shot) => (
                        <Image
                          key={shot.alt}
                          src={shot.src}
                          alt=""
                          className="w-[70%] max-w-[320px] rounded-[16px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_16px_40px_-16px_rgba(0,0,0,0.3)] transition duration-500 ease-out group-hover:-translate-y-2"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="mt-auto flex w-full items-end justify-center gap-3 pt-10 sm:gap-4">
                      {game.hero.map((shot) => (
                        <Image
                          key={shot.alt}
                          src={shot.src}
                          alt=""
                          className="w-[44%] max-w-[200px] rounded-[16px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_16px_40px_-16px_rgba(0,0,0,0.3)] transition duration-500 ease-out group-hover:-translate-y-2"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
