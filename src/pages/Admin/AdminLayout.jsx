import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";

import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ==========================================
          ADMIN SIDEBAR
      ========================================== */}

      <AdminSidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* ==========================================
          MAIN AREA
      ========================================== */}

      <div className="lg:ml-72 min-h-screen">

        {/* ==========================================
            MOBILE TOP BAR
        ========================================== */}

        <div className="lg:hidden bg-gray-950 text-white h-16 px-4 flex items-center shadow-md">

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="w-11 h-11 rounded-xl hover:bg-gray-800 flex items-center justify-center transition"
            aria-label="Open admin menu"
          >
            <FiMenu size={24} />
          </button>

          <div className="ml-4">

            <p className="text-pink-500 text-xs uppercase tracking-widest font-bold">
              Trendy InVogue
            </p>

            <p className="font-bold">
              Admin Panel
            </p>

          </div>

        </div>

        {/* ==========================================
            ADMIN PAGE CONTENT
        ========================================== */}

        <main className="min-h-screen">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;