export const metadata = {
  title: { absolute: "Ziginity — Playful apps and games" },
  alternates: { canonical: "/" },
  description:
    "Ziginity: A studio crafting playful apps and games — original, surprising, and made with care.",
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
