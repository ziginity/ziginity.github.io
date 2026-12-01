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

export default function GameDetail({
  game,
  other,
}: {
  game: Game;
  other: Game;
}) {
  return (
    <article>
      <script
        type="application/ld+json"
        // Escape "<" so no string in the data can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gameJsonLd(game)).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <ArtGlow
          images={game.glow ?? game.hero.map((s) => s.src)}
          className={`left-1/2 ${game.landscape ? "top-[34rem]" : "top-[42rem]"} h-[28rem] w-[min(40rem,110%)] -translate-x-1/2 lg:left-auto lg:right-[4%] lg:top-16 lg:translate-x-0`}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 pb-16 pt-28 md:pt-36 lg:grid-cols-2 lg:gap-16">
            <div className="animate-rise">
              <Link
                className="group mb-8 inline-flex items-center gap-2 text-sm text-fg/65 transition hover:text-fg"
                href="/#games"
              >
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-0.5"
                >
                  ←
                </span>
                All games
              </Link>

              <div className="mb-6 flex items-center gap-4">
                <Image
                  src={game.icon}
                  alt={`${game.name} icon`}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-[16px] ring-[0.5px] ring-fg/15 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.3)]"
                />
                <div>
                  <p className="eyebrow">{game.tag}</p>
                  <p className="mt-1.5 text-sm text-fg/60">{game.subtitle}</p>
                </div>
              </div>

              <h1 className="mb-5 text-4xl font-semibold tracking-tight text-fg md:text-5xl">
                {game.name}
              </h1>

              {game.intro.map((p) => (
                <p
                  key={p}
                  className="mb-4 max-w-xl text-[15px] leading-relaxed text-fg/65"
                >
                  {p}
                </p>
              ))}

              <StoreLinks links={game.links} className="mt-8" />
            </div>

            {game.landscape ? (
              <div className="animate-rise-sm [animation-delay:120ms]">
                <WideShots
                  shots={game.hero}
                  priority
                  className="max-w-[580px]"
                />
              </div>
            ) : (
              <div className="animate-rise-sm flex items-end justify-center gap-4 [animation-delay:120ms] sm:gap-8">
                {game.hero.map((shot, i) => (
                  <ShotCard
                    key={shot.alt}
                    src={shot.src}
                    alt={shot.alt}
                    priority
                    className={
                      i === 0
                        ? "w-[44%] max-w-[230px] animate-float-slow"
                        : "w-[44%] max-w-[230px] -translate-y-4 animate-float"
                    }
                  />
                ))}
              </div>
            )}
          </div>

          {/* Stats strip */}
          <dl className="animate-rise mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] glass [animation-delay:220ms] md:grid-cols-4">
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
                How it plays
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
                  {game.trailer.vertical ? "See it in play" : "Trailer"}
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

      {/* Other game */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pb-16 md:pb-24">
            <div
              className="panel relative overflow-hidden rounded-[32px] p-6 md:p-10"
              data-aos="fade-up"
            >
              <p className="eyebrow">Also from Ziginity</p>
              <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src={other.icon}
                    alt={`${other.name} icon`}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-[14px] ring-[0.5px] ring-fg/15"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-fg">{other.name}</h3>
                    <p className="mt-1 text-[15px] text-fg/60">{other.short}</p>
                  </div>
                </div>
                <Link
                  className="btn btn-ghost shrink-0"
                  href={`/${other.slug}/`}
                >
                  View game
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
