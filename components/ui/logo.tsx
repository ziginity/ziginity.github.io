import Link from "next/link";

/* Ziginity mark (1D): a bold circular orbit pierced diagonally by a curved-arm
   spear Z. The Z's upper and lower arms curve concentrically along the ring
   before flaring tangentially into twin razor points; two flanking arcs
   embrace the blade across crisp diagonal channels. */
const Z_SPEAR =
  "M34.73 25.21A43 43 0 0 1 59.18 17.01L109.81 16.04L47.62 85.11A28 28 0 0 0 79.45 80.14L85.27 94.79A43 43 0 0 1 60.82 102.99L10.19 103.96L72.38 34.89A28 28 0 0 0 40.55 39.86Z";
const ARC_LEFT =
  "M29.77 29.42A43 43 0 0 0 22.34 80.75L33.33 68.54A28 28 0 0 1 36.44 44.87Z";
const ARC_RIGHT =
  "M90.23 90.58A43 43 0 0 0 97.66 39.25L86.67 51.46A28 28 0 0 1 83.56 75.13Z";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="6 6 108 108"
      className={className}
      aria-hidden="true"
    >
      <path d={Z_SPEAR} fill="currentColor" />
      <path d={ARC_LEFT} fill="currentColor" />
      <path d={ARC_RIGHT} fill="currentColor" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Ziginity"
      className={`group inline-flex items-center gap-[7px] text-fg transition-opacity duration-200 hover:opacity-75 ${className}`}
    >
      <BrandMark className="size-7 shrink-0 text-[#0891b2] motion-safe:transition-transform group-hover:rotate-12" />
      <span className="font-brand text-[18px] font-bold leading-none tracking-[-0.03em]">
        Ziginity
      </span>
    </Link>
  );
}
