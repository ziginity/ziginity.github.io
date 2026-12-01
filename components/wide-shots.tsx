import type { Shot } from "@/lib/games";
import ShotCard from "@/components/shot-card";

/**
 * A landscape (16:9) game's hero: one large shot, centered. Two wide shots
 * side by side come out too small, and overlapped they look lopsided; the
 * rest are in the gallery.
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
  const [shot] = shots;
  return (
    <ShotCard
      src={shot.src}
      alt={shot.alt}
      priority={priority}
      className={`mx-auto w-full ${float ? "animate-float-slow" : ""} ${className}`}
    />
  );
}
