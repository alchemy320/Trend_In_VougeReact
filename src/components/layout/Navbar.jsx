import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";

import {
  FiSearch,
  FiShoppingBag,
  FiHeart,
  FiUser,
  FiShield,
} from "react-icons/fi";

import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";

const Navbar = () => {
  const { token, logout, isAdmin } = useContext(AuthContext);
  const { totalItems } = useContext(CartContext);

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const query = search.trim();

      if (query !== "") {
        navigate(`/search?q=${encodeURIComponent(query)}`);
        setSearch("");
      }
    }
  };

  return (
    <nav className="bg-gray-950 text-white shadow-lg">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* ==========================================
              LOGO
          ========================================== */}

          <Link
            to="/"
            className="text-3xl font-bold text-white tracking-wide"
          >
            Trendy{" "}
            <span className="text-pink-500">
              InVogue
            </span>
          </Link>

          {/* ==========================================
              NAVIGATION
          ========================================== */}

          <div className="hidden lg:flex items-center space-x-8">

            <Link
              to="/"
              className="text-gray-300 hover:text-pink-500 transition"
            >
              Home
            </Link>

            <Link
              to="/shop"
              className="text-gray-300 hover:text-pink-500 transition"
            >
              Shop
            </Link>

            <Link
              to="/categories"
              className="text-gray-300 hover:text-pink-500 transition"
            >
              Categories
            </Link>

            <Link
              to="/trending"
              className="text-gray-300 hover:text-pink-500 transition"
            >
              Trending
            </Link>

            <Link
              to="/contact"
              className="text-gray-300 hover:text-pink-500 transition"
            >
              Contact
            </Link>

          </div>

          {/* ==========================================
              SEARCH
          ========================================== */}

          <div className="hidden md:flex items-center bg-gray-800 rounded-full px-4 py-2">

            <FiSearch className="text-gray-400" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              className="bg-transparent text-white placeholder-gray-400 outline-none ml-2 w-44"
            />

          </div>

          {/* ==========================================
              RIGHT SIDE
          ========================================== */}

          <div className="flex items-center gap-5">

            {/* ==========================================
                ADMIN PANEL
                ONLY VISIBLE TO ADMINS
            ========================================== */}

            {token && isAdmin && (
              <Link
                to="/admin"
                className="hidden md:flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-xl font-semibold transition"
                title="Back to Admin Panel"
              >
                <FiShield size={18} />

                <span>
                  Admin Panel
                </span>
              </Link>
            )}

            {/* ==========================================
                WISHLIST
            ========================================== */}

            <Link
              to="/wishlist"
              className="relative text-3xl text-gray-300 hover:text-pink-500 transition"
              title="Wishlist"
            >
              <FiHeart />
            </Link>

            {/* ==========================================
                CART
            ========================================== */}

            <Link
              to="/cart"
              className="relative text-2xl text-gray-300 hover:text-pink-500 transition"
              title="Shopping Cart"
            >
              <FiShoppingBag />

              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            </Link>

            {/* ==========================================
                PROFILE
            ========================================== */}

            {token && (
              <Link
                to="/profile"
                className="text-2xl text-gray-300 hover:text-pink-500 transition"
                title="My Profile"
              >
                <FiUser />
              </Link>
            )}

            {/* ==========================================
                LOGIN / LOGOUT
            ========================================== */}

            {token ? (
              <button
                type="button"
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="border border-pink-600 text-pink-500 hover:bg-pink-600 hover:text-white px-4 py-2 rounded-lg transition"
                >
                  Register
                </Link>
              </>
            )}

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;