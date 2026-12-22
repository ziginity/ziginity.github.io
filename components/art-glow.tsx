import Image from "next/image";
import type { StaticImageData } from "next/image";

/**
 * Ambient light from the game art: the screenshots, blurred into a soft
 * pool of color that sits only behind the phone mockups, so the text stays
 * on the clean page. `className` places the pool (position and size).
 */
export default function ArtGlow({
  images,
  className = "",
}: {
  images: StaticImageData[];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className={`absolute flex overflow-hidden rounded-full opacity-40 blur-[80px] brightness-[1.35] saturate-[1.3] ${className}`}
      >
        {images.slice(0, 2).map((src, i) => (
          <Image key={i} src={src} alt="" className="h-full w-1/2 object-cover" />
        ))}
      </div>
    </div>
  );
}
