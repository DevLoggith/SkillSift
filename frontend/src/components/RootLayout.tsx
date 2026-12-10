import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import SearchCard from "./SearchCard";

function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex flex-col flex-[1_0_auto] max-w-6xl items-center text-center text-balance py-12 my-12 mx-auto">
        <Outlet />
        <SearchCard />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
