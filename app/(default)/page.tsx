export const metadata = {
  title: "Small games, one big idea each",
  alternates: { canonical: "/" },
  description:
    "Ziginity is an independent studio making small, calm games and apps, each built around one idea, like a chess puzzle where every piece is a bomb.",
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
