import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiShoppingBag,
  FiArrowLeft,
  FiInfo,
} from "react-icons/fi";

import { AuthContext } from "../context/AuthContext";

const AdminOrders = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  // ==========================================
  // LOGIN PROTECTION
  // ==========================================

  if (!token) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <header className="bg-gray-950 text-white px-6 py-6 shadow-lg">

        <div className="max-w-7xl mx-auto">

          <button
            onClick={() => navigate("/admin")}
            className="flex items-center gap-2 text-gray-300 hover:text-white mb-5 transition"
          >
            <FiArrowLeft />
            Back to Dashboard
          </button>

          <p className="text-pink-500 uppercase tracking-widest text-sm font-semibold">
            Store Management
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Manage Orders
          </h1>

          <p className="text-gray-400 mt-2">
            View and manage customer orders.
          </p>

        </div>

      </header>

      {/* ====================================== */}
      {/* MAIN */}
      {/* ====================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-white rounded-3xl shadow-lg p-10">

          <div className="text-center py-12">

            <div className="bg-green-100 w-fit p-5 rounded-3xl mx-auto">

              <FiShoppingBag
                size={50}
                className="text-green-600"
              />

            </div>

            <h2 className="text-3xl font-bold mt-6">
              No Orders Yet
            </h2>

            <p className="text-gray-500 max-w-lg mx-auto mt-3">
              Customer orders will appear here once
              the order system is connected to the
              backend.
            </p>

            <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-xl p-5 max-w-xl mx-auto mt-8 flex gap-3 text-left">

              <FiInfo
                size={24}
                className="flex-shrink-0 mt-1"
              />

              <p>
                The order management page is ready.
                We will connect it to the Django
                order system after the checkout and
                payment flow is finalized.
              </p>

            </div>

            <button
              onClick={() => navigate("/admin")}
              className="mt-8 bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Back to Admin Dashboard
            </button>

          </div>

        </div>

      </main>

    </div>
  );
};

export default AdminOrders;