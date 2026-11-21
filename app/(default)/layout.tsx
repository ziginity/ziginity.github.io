import AosInit from "@/components/aos-init";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AosInit />

      <Header />

      <main className="grow">{children}</main>

      <Footer border={true} />
    </>
  );
}
