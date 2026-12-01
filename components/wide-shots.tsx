import type { Shot } from "@/lib/games";
import ShotCard from "@/components/shot-card";

/**
 * Two landscape (16:9) screenshots, overlapped: the first large at the top
 * left, the second smaller in front at the bottom right. Side by side, wide
 * shots would come out too small to read.
 */
export default function WideShots({
  shots,
  className = "",
  priority = false,
  float = true,
}: {
  shots: Shot[];
  className?: string;
  priority?: boolean;
  /** Bob gently, like the portrait hero shots. */
  float?: boolean;
}) {
  const [first, second] = shots;
  return (
    <div className={`relative w-full pb-[22%] ${className}`}>
      <ShotCard
        src={first.src}
        alt={first.alt}
        priority={priority}
        className={`relative w-[84%] ${float ? "animate-float-slow" : ""}`}
      />
      {second && (
        <ShotCard
          src={second.src}
          alt={second.alt}
          priority={priority}
          className={`absolute bottom-0 right-0 z-10 w-[60%] ${float ? "animate-float" : ""}`}
        />
      )}
    </div>
  );
}
