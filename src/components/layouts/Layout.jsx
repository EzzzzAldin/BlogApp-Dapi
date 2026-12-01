import { Outlet } from "react-router";
import Navbar from "./Navbar";

function Layout() {
  return (
    <>
      <Navbar />
      <main className="max-w-page mx-auto px-4 py-10">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
