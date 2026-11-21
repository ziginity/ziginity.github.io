import Image from "next/image";
import Link from "next/link";

import { games } from "@/lib/games";
import { withLiveLinks } from "@/lib/store-status";

/* One tile per game, laid out like Apple's product tiles: name, one line,
   a single pill, and the screenshots rising from the bottom edge. */
export default async function Games() {
  const list = await Promise.all(games.map(withLiveLinks));

  return (
    <section id="games" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-20 md:py-28">
          <div
            className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-4xl font-semibold tracking-[-0.02em] text-fg md:text-5xl">
              Two boards, one idea.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-fg/60 md:text-xl">
              Both games turn chess pieces into bombs. Same rule, two
              completely different moods.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
            {list.map((game, i) => (
              <Link
                key={game.slug}
                href={`/${game.slug}/`}
                className="group block"
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="surface flex h-full flex-col items-center overflow-hidden rounded-[32px] px-6 pt-12 text-center md:pt-14">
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

                  <div className="mt-10 flex w-full items-end justify-center gap-4 sm:gap-5">
                    {game.hero.map((shot) => (
                      <Image
                        key={shot.alt}
                        src={shot.src}
                        alt=""
                        className="-mb-6 w-[40%] max-w-[200px] rounded-t-[18px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_16px_40px_-16px_rgba(0,0,0,0.3)] transition duration-500 ease-out group-hover:-translate-y-2"
                      />
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
