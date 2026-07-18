import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function UserLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Navbar
        onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="container-fluid py-4">

        <div className="row g-4">

          <aside className="col-lg-3 col-xl-2 d-none d-lg-block">
            <Sidebar isOpen />
          </aside>

          <div className="d-lg-none">
            <Sidebar
              isOpen={isSidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          </div>

          <main className="col-12 col-lg-9 col-xl-10">
            <Outlet />
          </main>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default UserLayout;