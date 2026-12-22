export const metadata = {
  title: { absolute: "Ziginity — Playful apps and games" },
  alternates: { canonical: "/" },
  description:
    "Ziginity: Original games and playful apps for curious minds.",
};

import Hero from "@/components/hero-home";
import Games from "@/components/games";

export default function Home() {
  return (
    <>
      <Hero />
      <Games />
    </>
  );
}
