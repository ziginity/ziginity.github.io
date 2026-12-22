"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Game, Shot } from "@/lib/games";
import { TAGLINE } from "@/lib/site";

type Item = Pick<
  Game,
  "kind" | "slug" | "name" | "icon" | "landscape" | "demo"
> & { shot: Shot; video?: string; vertical?: boolean };
const colors: Record<string, string> = {
  "chess-bang": "#ffe2af",
  "mystical-east": "#ffbfae",
  "ring-a-ding": "#96dbff",
  moonswing: "#bdb3ff",
  "hello-melodica": "#97eed1",
};

export default function Showcase({ items }: { items: Item[] }) {
  const [index, select] = useState(0);
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = items[index];
  const sides = items
    .filter((item) => item !== current && !item.landscape)
    .slice(0, 2);
  const href = "/" + current.slug + "/";
  return (
    <div className="showcase">
      <div className="animate-rise">
        <h1 className="font-brand">
          Playful ideas.
          <br />
          <span>Big surprises.</span>
        </h1>
        <p className="mt-5 text-balance text-lg text-fg/70 md:text-xl">
          {TAGLINE}
        </p>
      </div>
      <div
        className="stage"
        style={{
          background:
            "radial-gradient(ellipse closest-side," +
            colors[current.slug] +
            " 0%,transparent 100%)",
        }}
      >
        <svg
          className="orbit"
          viewBox="0 0 600 540"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="300"
            cy="270"
            rx="305"
            ry="183"
            transform="rotate(-30 300 270)"
            stroke="#0891b2"
            strokeOpacity=".32"
            strokeDasharray="5 6"
          />
          <path
            id="spark"
            d="M0 -23 Q3 -3 19 0 Q3 3 0 23 Q-3 3 -19 0 Q-3 -3 0 -23"
            fill="currentColor"
            transform="translate(99 79)"
            color="#06b6d4"
          />
          <use
            href="#spark"
            transform="translate(443 377) scale(.75)"
            color="#0891b2"
          />
          <circle cx="481" cy="57" r="8" fill="#ffb44e" />
          <circle cx="65" cy="425" r="6" fill="#14b8a6" />
        </svg>
        <div key={current.slug} className="fan animate-rise-sm">
          {!current.landscape &&
            sides.map((item, i) => (
              <button
                key={item.slug}
                className={"wing wing-" + i}
                onClick={() => select(items.indexOf(item))}
                aria-label={"Preview " + item.name}
              >
                <Image priority src={item.shot.src} alt="" />
              </button>
            ))}
          <Link
            href={href}
            className={current.landscape ? "front wide" : "front"}
            aria-label={"Explore " + current.name}
          >
            <Image priority src={current.shot.src} alt={current.shot.alt} />
          </Link>
        </div>
      </div>
      <div className="controls">
        <div
          className="picker glass"
          role="group"
          aria-label="Choose a game or app"
        >
          {items.map((item, i) => (
            <button
              key={item.slug}
              aria-label={item.name}
              title={item.name}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <Image src={item.icon} width={52} height={52} alt="" />
            </button>
          ))}
        </div>
        <p aria-live="polite" className="my-4 text-sm font-semibold">
          <Link href={href} className="hover:underline">
            {current.name} ↗
          </Link>
        </p>
        <div className="flex justify-center gap-3 lg:justify-start">
          <a href={current.demo || href} className="btn play-now">
            <svg width="15" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                fill="currentColor"
                d="M2 2Q2 0 4 1L15 7Q16 8 15 9L4 15Q2 16 2 14Z"
              />
            </svg>
            {current.demo
              ? "Play free"
              : current.kind === "app"
                ? "Explore app"
                : "Explore game"}
          </a>
          {current.video && (
            <button
              className="btn btn-ghost"
              onClick={() => {
                dialog.current?.showModal();
                setPlaying(true);
              }}
            >
              Watch trailer
            </button>
          )}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={current.name + " trailer"}
        onClose={() => setPlaying(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto bg-transparent text-white backdrop:bg-black/80"
      >
        <button
          className="ml-auto block h-12 px-3 font-semibold"
          onClick={() => dialog.current?.close()}
        >
          Close ×
        </button>
        {playing && (
          <iframe
            title={current.name + " trailer"}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className={
              current.vertical
                ? "aspect-[9/16] w-[min(90vw,44dvh)]"
                : "aspect-video w-[min(92vw,130dvh)]"
            }
            src={
              "https://www.youtube-nocookie.com/embed/" +
              current.video +
              "?autoplay=1"
            }
          />
        )}
      </dialog>
    </div>
  );
}
