import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="grid min-h-screen grid-rows-[72px_1fr_minmax(64px,auto)] bg-palette-warmWhite text-palette-ink max-[720px]:grid-rows-[64px_1fr_auto]">
      <Header />
      <div className="grid min-h-0 grid-cols-[220px_minmax(0,1fr)] max-[720px]:grid-cols-1">
        <Sidebar />
        {children}
      </div>
      <Footer />
    </main>
  );
}
