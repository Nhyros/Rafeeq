import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";
import Footer from "./Footer.jsx";

function AppLayout() {
  return (
    <main className="grid min-h-screen grid-rows-[72px_1fr_minmax(64px,auto)] bg-palette-warmWhite text-palette-ink max-[720px]:grid-rows-[64px_1fr_auto]">
      <Header />
      <div className="grid min-h-0 grid-cols-[220px_minmax(0,1fr)] max-[720px]:grid-cols-1">
        <Sidebar />
        <Outlet />
      </div>
      <Footer />
    </main>
  );
}

export default AppLayout;
