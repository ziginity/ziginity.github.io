import Image from "next/image";
import type { StaticImageData } from "next/image";

/** A portrait game screenshot as a lifted card with a soft drop shadow. */
export default function ShotCard({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={className}>
      <div className="relative">
        <Image
          src={src}
          alt={alt}
          priority={priority}
          className="block w-full rounded-[18px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08),0_30px_60px_-24px_rgba(0,0,0,0.35)] sm:rounded-[26px]"
        />
      </div>
    </div>
  );
}
