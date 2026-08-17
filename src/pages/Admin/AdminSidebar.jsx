import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiPackage,
  FiGrid,
  FiShoppingBag,
  FiShoppingCart,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { AuthContext } from "../../context/AuthContext";

const AdminSidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: FiHome,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: FiPackage,
    },
    {
      name: "Categories",
      path: "/admin/categories",
      icon: FiGrid,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: FiShoppingBag,
    },
  ];

  return (
    <>
      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-72
          bg-gray-950 text-white
          shadow-2xl
          flex flex-col
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* BRAND */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-gray-800">
          <div>
            <p className="text-pink-500 text-xs uppercase tracking-[0.25em] font-bold">
              Trendy InVogue
            </p>

            <h1 className="text-xl font-bold mt-1">
              Admin Panel
            </h1>
          </div>

          {/* MOBILE CLOSE */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="lg:hidden w-10 h-10 rounded-xl hover:bg-gray-800 flex items-center justify-center"
          >
            <FiX size={22} />
          </button>
        </div>

        {/* ADMIN USER */}
        <div className="px-5 py-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-pink-600 flex items-center justify-center text-xl font-bold">
              {user?.username?.charAt(0).toUpperCase() || "A"}
            </div>

            <div className="min-w-0">
              <p className="text-white font-semibold truncate">
                {user?.username || "Admin"}
              </p>

              <p className="text-gray-400 text-sm">
                Administrator
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold px-3 mb-3">
            Management
          </p>

          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/admin"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `
                    flex items-center gap-4
                    px-4 py-3.5
                    rounded-xl
                    font-semibold
                    transition
                    ${
                      isActive
                        ? "bg-pink-600 text-white shadow-lg"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }
                    `
                  }
                >
                  <Icon size={21} />

                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>

          {/* STORE */}
          <div className="mt-8">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold px-3 mb-3">
              Store
            </p>

            <NavLink
              to="/products"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-gray-300 hover:bg-gray-800 hover:text-white font-semibold transition"
            >
              <FiShoppingCart size={21} />

              <span>View Store</span>
            </NavLink>
          </div>
        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t border-gray-800">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 font-semibold transition"
          >
            <FiLogOut size={21} />

            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;