import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiPackage,
  FiGrid,
  FiShoppingBag,
  FiDollarSign,
  FiPlus,
  FiLogOut,
} from "react-icons/fi";

import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { token, user, logout } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // LOAD ADMIN DATA
  // ==========================================

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);

        const [productsResponse, categoriesResponse] =
  await Promise.all([
    api.get("/products/products/"),
   api.get("/products/categories/"),
  ]);

        setProducts(productsResponse.data);
        setCategories(categoriesResponse.data);
      } catch (error) {
        console.error(
          "Error loading admin dashboard:",
          error.response?.data || error
        );

        // If the user is not authorized
        if (error.response?.status === 401 || error.response?.status === 403) {
          alert("You are not authorized to access the admin dashboard.");
          navigate("/");
        }
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      loadDashboard();
    } else {
      navigate("/login");
    }
  }, [token, navigate]);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ==========================================
  // CALCULATE PRODUCT VALUE
  // ==========================================

  const totalProductValue = products.reduce(
    (total, product) =>
      total + Number(product.price || 0),
    0
  );

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600 font-semibold">
            Loading Admin Dashboard...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // DASHBOARD
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ====================================== */}
      {/* ADMIN HEADER */}
      {/* ====================================== */}

      <header className="bg-gray-950 text-white px-6 py-5 shadow-lg">

        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <div>
            <p className="text-pink-500 uppercase tracking-widest text-sm font-semibold">
              Trendy InVogue
            </p>

            <h1 className="text-3xl font-bold mt-1">
              Admin Dashboard
            </h1>

            <p className="text-gray-400 mt-1">
              Welcome, {user?.username || "Admin"}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl font-semibold transition"
          >
            <FiLogOut />
            Logout
          </button>

        </div>

      </header>

      {/* ====================================== */}
      {/* MAIN CONTENT */}
      {/* ====================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* ==================================== */}
        {/* PAGE INTRO */}
        {/* ==================================== */}

        <div className="mb-10">

          <p className="text-pink-600 font-semibold uppercase tracking-widest">
            Store Management
          </p>

          <h2 className="text-4xl font-bold mt-2">
            Overview
          </h2>

          <p className="text-gray-500 mt-2">
            Manage your Trendy InVogue store from one place.
          </p>

        </div>

        {/* ==================================== */}
        {/* STAT CARDS */}
        {/* ==================================== */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          {/* PRODUCTS */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <div className="flex items-center justify-between">

              <div className="bg-pink-100 p-4 rounded-2xl">
                <FiPackage
                  size={28}
                  className="text-pink-600"
                />
              </div>

              <span className="text-gray-400 text-sm">
                Products
              </span>

            </div>

            <h3 className="text-4xl font-bold mt-6">
              {products.length}
            </h3>

            <p className="text-gray-500 mt-1">
              Products in store
            </p>

          </div>

          {/* CATEGORIES */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <div className="flex items-center justify-between">

              <div className="bg-purple-100 p-4 rounded-2xl">
                <FiGrid
                  size={28}
                  className="text-purple-600"
                />
              </div>

              <span className="text-gray-400 text-sm">
                Categories
              </span>

            </div>

            <h3 className="text-4xl font-bold mt-6">
              {categories.length}
            </h3>

            <p className="text-gray-500 mt-1">
              Product categories
            </p>

          </div>

          {/* ORDERS */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <div className="flex items-center justify-between">

              <div className="bg-green-100 p-4 rounded-2xl">
                <FiShoppingBag
                  size={28}
                  className="text-green-600"
                />
              </div>

              <span className="text-gray-400 text-sm">
                Orders
              </span>

            </div>

            <h3 className="text-4xl font-bold mt-6">
              0
            </h3>

            <p className="text-gray-500 mt-1">
              Orders received
            </p>

          </div>

          {/* VALUE */}

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <div className="flex items-center justify-between">

              <div className="bg-yellow-100 p-4 rounded-2xl">
                <FiDollarSign
                  size={28}
                  className="text-yellow-600"
                />
              </div>

              <span className="text-gray-400 text-sm">
                Inventory
              </span>

            </div>

            <h3 className="text-3xl font-bold mt-6">
              KSh{" "}
              {totalProductValue.toLocaleString()}
            </h3>

            <p className="text-gray-500 mt-1">
              Listed product value
            </p>

          </div>

        </div>

        {/* ==================================== */}
        {/* MANAGEMENT BUTTONS */}
        {/* ==================================== */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          {/* PRODUCTS */}

          <button
            onClick={() => navigate("/admin/products")}
            className="bg-white rounded-3xl shadow-lg p-7 text-left hover:shadow-xl hover:-translate-y-1 transition"
          >

            <div className="bg-pink-100 w-fit p-4 rounded-2xl">
              <FiPackage
                size={30}
                className="text-pink-600"
              />
            </div>

            <h3 className="text-2xl font-bold mt-5">
              Manage Products
            </h3>

            <p className="text-gray-500 mt-2">
              Add, edit and delete products from your store.
            </p>

            <div className="mt-5 flex items-center gap-2 text-pink-600 font-semibold">
              <FiPlus />
              Manage Products
            </div>

          </button>

          {/* CATEGORIES */}

          <button
            onClick={() => navigate("/admin/categories")}
            className="bg-white rounded-3xl shadow-lg p-7 text-left hover:shadow-xl hover:-translate-y-1 transition"
          >

            <div className="bg-purple-100 w-fit p-4 rounded-2xl">
              <FiGrid
                size={30}
                className="text-purple-600"
              />
            </div>

            <h3 className="text-2xl font-bold mt-5">
              Manage Categories
            </h3>

            <p className="text-gray-500 mt-2">
              Create and organize your fashion categories.
            </p>

            <div className="mt-5 flex items-center gap-2 text-purple-600 font-semibold">
              <FiPlus />
              Manage Categories
            </div>

          </button>

          {/* ORDERS */}

          <button
            onClick={() => navigate("/admin/orders")}
            className="bg-white rounded-3xl shadow-lg p-7 text-left hover:shadow-xl hover:-translate-y-1 transition"
          >

            <div className="bg-green-100 w-fit p-4 rounded-2xl">
              <FiShoppingBag
                size={30}
                className="text-green-600"
              />
            </div>

            <h3 className="text-2xl font-bold mt-5">
              Manage Orders
            </h3>

            <p className="text-gray-500 mt-2">
              View customer orders and manage their status.
            </p>

            <div className="mt-5 flex items-center gap-2 text-green-600 font-semibold">
              <FiShoppingBag />
              View Orders
            </div>

          </button>

        </div>

        {/* ==================================== */}
        {/* RECENT PRODUCTS */}
        {/* ==================================== */}

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-2xl font-bold">
                Recent Products
              </h2>

              <p className="text-gray-500 mt-1">
                Products currently available in your store.
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/products")}
              className="text-pink-600 font-semibold hover:text-pink-700"
            >
              View All
            </button>

          </div>

          {products.length === 0 ? (

            <div className="text-center py-10">

              <FiPackage
                size={45}
                className="mx-auto text-gray-300"
              />

              <p className="text-gray-500 mt-4">
                No products found.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr className="border-b">

                    <th className="text-left py-4">
                      Product
                    </th>

                    <th className="text-left py-4">
                      Category
                    </th>

                    <th className="text-left py-4">
                      Price
                    </th>

                    <th className="text-right py-4">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {products.slice(0, 5).map((product) => (

                    <tr
                      key={product.id}
                      className="border-b last:border-b-0"
                    >

                      <td className="py-4">

                        <div className="flex items-center gap-4">

                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-14 h-14 rounded-xl object-cover"
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center">
                              <FiPackage className="text-gray-400" />
                            </div>
                          )}

                          <span className="font-semibold">
                            {product.name}
                          </span>

                        </div>

                      </td>

                      <td className="py-4 text-gray-500">
                        {product.category_name || "—"}
                      </td>

                      <td className="py-4 font-semibold">
                        KSh{" "}
                        {Number(
                          product.price || 0
                        ).toLocaleString()}
                      </td>

                      <td className="py-4 text-right">

                        <button
                          onClick={() =>
                            navigate("/admin/products")
                          }
                          className="text-pink-600 font-semibold hover:text-pink-700"
                        >
                          Manage
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

    </div>
  );
};

export default AdminDashboard;