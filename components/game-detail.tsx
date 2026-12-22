import Image from "next/image";
import Link from "next/link";

import { gameJsonLd, type Game } from "@/lib/games";
import ArtGlow from "@/components/art-glow";
import FeatureIcon from "@/components/feature-icon";
import Gallery from "@/components/gallery";
import ShotCard from "@/components/shot-card";
import StoreLinks from "@/components/store-links";
import Trailer from "@/components/trailer";
import WideShots from "@/components/wide-shots";
import { listedGames } from "@/lib/store-status";

export default async function GameDetail({ game }: { game: Game }) {
  const isApp = game.kind === "app";
  const others = (await listedGames()).filter((g) => g.slug !== game.slug);
  return (
    <article>
      <script
        type="application/ld+json"
        // Escape "<" so no string in the data can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gameJsonLd(game)).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero: centered, like the home page. */}
      <section className="relative overflow-hidden">
        <ArtGlow
          images={game.glow ?? game.hero.map((s) => s.src)}
          className="bottom-[10%] left-1/2 h-[26rem] w-[min(52rem,120%)] -translate-x-1/2 md:h-[30rem]"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pb-16 pt-28 text-center md:pt-36">
            <Link
              className="animate-rise group inline-flex items-center gap-2 text-sm text-fg/65 transition hover:text-fg"
              href={isApp ? "/#apps" : "/#games"}
            >
              <span
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-0.5"
              >
                ←
              </span>
              {isApp ? "All apps" : "All games"}
            </Link>

            <Image
              src={game.icon}
              alt={`${game.name} icon`}
              width={96}
              height={96}
              priority
              className="animate-rise mx-auto mt-8 size-20 rounded-[22px] shadow-[0_16px_36px_-16px_rgba(0,0,0,0.35)] ring-[0.5px] ring-fg/15 [animation-delay:40ms] md:size-24 md:rounded-[26px]"
            />

            <p className="animate-rise mt-6 text-[15px] font-medium text-fg/55 [animation-delay:80ms]">
              {game.tag}
            </p>
            <h1 className="animate-rise mx-auto mt-2 max-w-4xl text-balance text-4xl font-semibold tracking-[-0.03em] text-fg [animation-delay:80ms] md:text-6xl">
              {game.name}
            </h1>
            <p className="animate-rise mt-4 text-xl text-fg/65 [animation-delay:120ms] md:text-2xl">
              {game.subtitle}
            </p>

            <div className="animate-rise mt-9 flex justify-center [animation-delay:200ms]">
              <StoreLinks links={game.links} demo={game.demo} className="justify-center" />
            </div>

            <div className="animate-rise-sm mt-14 [animation-delay:260ms] md:mt-16">
              {game.landscape ? (
                <WideShots shots={game.hero} priority className="max-w-[760px]" />
              ) : (
                <div className="flex items-end justify-center gap-4 sm:gap-8">
                  {game.hero.map((shot, i) => (
                    <ShotCard
                      key={shot.alt}
                      src={shot.src}
                      alt={shot.alt}
                      priority
                      className={`w-[44%] max-w-[250px] ${
                        i === 0 ? "animate-float-slow" : "animate-float"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="animate-rise mx-auto mt-10 max-w-2xl space-y-4 [animation-delay:160ms]">
              {game.intro.map((p) => (
                <p key={p} className="text-[15px] leading-relaxed text-fg/65 md:text-base">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Stats strip */}
          <dl className="animate-rise grid grid-cols-2 gap-px overflow-hidden rounded-[28px] glass [animation-delay:300ms] md:grid-cols-4">
            {game.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse items-center justify-center px-6 py-7 text-center"
              >
                <dt className="mt-1 text-[13px] font-medium text-fg/60">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-bold tracking-tight text-fg">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Features */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-16 md:py-24">
            <div
              className="mx-auto max-w-3xl pb-12 text-center md:pb-16"
              data-aos="fade-up"
            >
              <h2 className="text-4xl font-semibold tracking-[-0.02em] text-fg md:text-5xl">
                {isApp ? "How it works" : "How it plays"}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {game.features.map((f, i) => {
                const last = i === game.features.length - 1;
                // A card left alone on the last row stretches across it.
                const n = game.features.length;
                const span = [
                  last && n % 2 === 1 ? "sm:col-span-2" : "",
                  last && n % 3 === 1 ? "md:col-span-3" : "md:col-span-1",
                ].join(" ");
                return (
                  // AOS on the wrapper keeps the hover transition intact.
                  <div
                    key={f.title}
                    className={`surface rounded-[28px] ${span}`}
                    data-aos="fade-up"
                    data-aos-delay={(i % 3) * 60}
                  >
                    <div className="group h-full p-6 md:p-8">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-950 text-fg">
                        <FeatureIcon d={f.icon} />
                      </span>
                      <h3 className="mb-2 mt-5 font-semibold text-fg">
                        {f.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-fg/60">
                        {f.body}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-8 md:py-12">
            <div
              className="mx-auto max-w-3xl pb-10 text-center md:pb-14"
              data-aos="fade-up"
            >
              <h2 className="text-4xl font-semibold tracking-[-0.02em] text-fg md:text-5xl">
                Screenshots
              </h2>
              <p className="mt-4 text-[15px] text-fg/60">
                Click any shot to enlarge it.
              </p>
            </div>
            <Gallery shots={game.gallery} landscape={game.landscape} />
          </div>
        </div>
      </section>

      {/* Trailer */}
      {game.trailer && (
        <section>
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="py-16 md:py-24">
              <div
                className="mx-auto max-w-3xl pb-10 text-center md:pb-14"
                data-aos="fade-up"
              >
                <h2 className="text-4xl font-semibold tracking-[-0.02em] text-fg md:text-5xl">
                  {game.trailer.heading ??
                    (game.trailer.vertical ? "See it in play" : "Trailer")}
                </h2>
              </div>
              <div data-aos="fade-up" data-aos-delay="60">
                <Trailer
                  id={game.trailer.id}
                  poster={game.trailer.poster}
                  title={`${game.name} trailer`}
                  vertical={game.trailer.vertical}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* More from Ziginity: every other title, one row. */}
      {others.length > 0 && (
        <section>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="pb-16 pt-8 md:pb-24 md:pt-12">
              <div
                className="mx-auto max-w-3xl pb-10 text-center md:pb-12"
                data-aos="fade-up"
              >
                <h2 className="text-3xl font-semibold tracking-[-0.02em] text-fg md:text-4xl">
                  More from Ziginity
                </h2>
              </div>
              <div
                className={`grid gap-4 sm:grid-cols-2 ${
                  others.length === 3
                    ? "lg:grid-cols-3"
                    : others.length >= 4
                      ? "lg:grid-cols-4"
                      : ""
                }`}
              >
                {others.map((o, i) => (
                  <Link
                    key={o.slug}
                    href={`/${o.slug}/`}
                    className="group block"
                    data-aos="fade-up"
                    data-aos-delay={i * 60}
                  >
                    <div className="surface flex h-full flex-col items-center rounded-[28px] px-6 py-8 text-center transition duration-300 group-hover:-translate-y-1">
                      <Image
                        src={o.icon}
                        alt=""
                        width={64}
                        height={64}
                        className="size-16 rounded-[16px] ring-[0.5px] ring-fg/15"
                      />
                      <p className="mt-4 text-[13px] font-medium text-fg/55">
                        {o.tag}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold leading-snug text-fg">
                        {o.name}
                      </h3>
                      <p className="mt-1 text-[15px] text-fg/60">{o.subtitle}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
