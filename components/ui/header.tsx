"use client";

import { useEffect, useState } from "react";
import Logo from "./logo";

const NAV = "text-[13px] font-medium text-fg/70 transition hover:text-fg";

export default function Header({ showApps = false }: { showApps?: boolean }) {
  // The capsule always floats; it lifts a little more once content passes under it.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`glass mt-3 flex h-14 items-center justify-between gap-3 rounded-full pl-4 pr-2 transition-all duration-300 ${
            scrolled ? "bg-white/55" : ""
          }`}
        >
          <Logo />

          <nav className="flex items-center gap-3 sm:gap-7">
            <a className={NAV} href="/#games">
              Games
            </a>
            {showApps && (
              <a className={NAV} href="/#apps">
                Apps
              </a>
            )}
            <a className="btn-sm bg-cyan-50 text-cyan-800 hover:bg-cyan-100" href="mailto:ziginity@gmail.com">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
