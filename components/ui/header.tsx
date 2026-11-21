"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Logo from "./logo";

const NAV = "text-[13px] font-medium text-fg/70 transition hover:text-fg";

export default function Header() {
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
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div
          className={`glass mt-3 flex h-14 items-center justify-between gap-3 rounded-full pl-4 pr-2 transition-all duration-300 ${
            scrolled ? "bg-white/55" : ""
          }`}
        >
          <Logo />

          <nav className="flex items-center gap-5 sm:gap-7">
            <a className={`${NAV} hidden sm:inline-flex`} href="/#games">
              Games
            </a>
            <a className={NAV} href="mailto:ziginity@gmail.com">
              Contact
            </a>
            <Link href="/chess-bang/" className="btn-sm btn-primary">
              Download
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
