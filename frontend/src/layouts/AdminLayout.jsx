import { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import Footer from "../components/Footer";

function AdminLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <AdminNavbar
        onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="container-fluid py-4">

        <div className="row g-4">

          <aside className="col-lg-3 col-xl-2 d-none d-lg-block">
            <AdminSidebar isOpen />
          </aside>

          <div className="d-lg-none">
            <AdminSidebar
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

export default AdminLayout;