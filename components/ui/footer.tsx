import Link from "next/link";

import { listedGames } from "@/lib/store-status";

import { TAGLINE } from "@/lib/site";

import Logo from "./logo";

const LINK = "text-fg/60 transition hover:text-fg";

export default async function Footer({
  border = false,
}: {
  border?: boolean;
}) {
  const list = await listedGames();
  const columns = [
    { title: "Games", items: list.filter((g) => g.kind !== "app") },
    { title: "Apps", items: list.filter((g) => g.kind === "app") },
  ].filter((c) => c.items.length > 0);
  return (
    <footer className={border ? "border-t border-fg/10" : ""}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between md:py-14">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-fg/60">
              {TAGLINE}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-8 text-sm">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.items.map((game) => (
                    <li key={game.slug}>
                      <Link className={LINK} href={`/${game.slug}/`}>
                        {game.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="eyebrow mb-4">About</p>
              <ul className="space-y-2.5">
                <li>
                  <Link className={LINK} href="/privacy-policy/">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link className={LINK} href="/term-of-use/">
                    Terms
                  </Link>
                </li>
                <li>
                  <a
                    className={LINK}
                    href="https://www.youtube.com/@Ziginity"
                    target="_blank"
                    rel="noopener"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a className={LINK} href="mailto:ziginity@gmail.com">
                    ziginity@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-fg/10 py-6 text-[13px] text-fg/65">
          <span>&copy; {new Date().getFullYear()} Ziginity</span>
          <span>A little more play in every day.</span>
        </div>
      </div>
    </footer>
  );
}
