import AosInit from "@/components/aos-init";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import { listedGames } from "@/lib/store-status";

export default async function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const showApps = (await listedGames()).some((g) => g.kind === "app");
  return (
    <>
      <AosInit />

      <Header showApps={showApps} />

      <main className="grow">{children}</main>

      <Footer border={true} />
    </>
  );
}
