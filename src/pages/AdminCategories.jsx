import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
} from "react-icons/fi";

import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const AdminCategories = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================================
  // LOAD CATEGORIES
  // ==========================================

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError("");

      // CORRECT BACKEND ENDPOINT
      const response = await api.get("/products/categories/");

      console.log("Categories loaded:", response.data);

      // DRF normally returns an array here
      setCategories(response.data);
    } catch (err) {
      console.error(
        "Error loading categories:",
        err.response?.data || err.message || err
      );

      setError("Unable to load categories. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // CHECK LOGIN + LOAD DATA
  // ==========================================

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadCategories();
  }, [token, navigate]);

  // ==========================================
  // ADD CATEGORY
  // ==========================================

  const handleAddCategory = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const name = categoryName.trim();

    if (!name) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.post(
        "/products/categories/",
        {
          name: name,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Category created:", response.data);

      setCategoryName("");

      setSuccess("Category added successfully.");

      await loadCategories();
    } catch (err) {
      console.error(
        "Error creating category:",
        err.response?.data || err.message || err
      );

      const backendError = err.response?.data;

      setError(
        backendError?.name?.[0] ||
          backendError?.detail ||
          "Unable to create category."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // DELETE CATEGORY
  // ==========================================

  const handleDeleteCategory = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      // CORRECT DELETE ENDPOINT
      await api.delete(`/products/categories/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess("Category deleted successfully.");

      await loadCategories();
    } catch (err) {
      console.error(
        "Error deleting category:",
        err.response?.data || err.message || err
      );

      setError("Unable to delete this category.");
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <FiGrid
            size={50}
            className="mx-auto text-pink-600"
          />

          <p className="mt-4 text-gray-600 font-semibold">
            Loading Categories...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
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
            Manage Categories
          </h1>

          <p className="text-gray-400 mt-2">
            Create and organize your fashion categories.
          </p>

        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6">
            {success}
          </div>
        )}

        {/* ADD CATEGORY */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">

          <div className="flex items-center gap-4 mb-6">

            <div className="bg-purple-100 p-4 rounded-2xl">
              <FiPlus
                size={28}
                className="text-purple-600"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Add New Category
              </h2>

              <p className="text-gray-500 mt-1">
                Create a category for your products.
              </p>
            </div>

          </div>

          <form
            onSubmit={handleAddCategory}
            className="flex flex-col sm:flex-row gap-4"
          >

            <input
              type="text"
              value={categoryName}
              onChange={(e) =>
                setCategoryName(e.target.value)
              }
              placeholder="e.g. Men's Fashion"
              className="flex-1 border border-gray-300 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-pink-500"
            />

            <button
              type="submit"
              disabled={saving}
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-xl font-semibold transition disabled:bg-gray-400"
            >
              {saving ? "Adding..." : "Add Category"}
            </button>

          </form>
        </div>

        {/* CATEGORY LIST */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          <div className="p-8 border-b">

            <div className="flex items-center gap-4">

              <div className="bg-purple-100 p-4 rounded-2xl">
                <FiGrid
                  size={28}
                  className="text-purple-600"
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  All Categories
                </h2>

                <p className="text-gray-500 mt-1">
                  {categories.length}{" "}
                  {categories.length === 1
                    ? "category"
                    : "categories"}{" "}
                  in your store.
                </p>
              </div>

            </div>

          </div>

          {/* NO CATEGORIES */}
          {categories.length === 0 ? (
            <div className="p-12 text-center">

              <FiGrid
                size={50}
                className="mx-auto text-gray-300"
              />

              <h3 className="text-xl font-bold mt-4">
                No Categories Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Add your first category above.
              </p>

            </div>
          ) : (

            /* CATEGORIES */
            <div className="divide-y">

              {categories.map((category) => (
                <div
                  key={category.id}
                  className="flex items-center justify-between p-6 hover:bg-gray-50 transition"
                >

                  <div className="flex items-center gap-4">

                    <div className="bg-purple-100 p-3 rounded-xl">
                      <FiGrid
                        size={22}
                        className="text-purple-600"
                      />
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg">
                        {category.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Category ID: {category.id}
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={() =>
                      handleDeleteCategory(category.id)
                    }
                    className="flex items-center gap-2 text-red-600 hover:text-red-800 font-semibold transition"
                  >
                    <FiTrash2 />
                    Delete
                  </button>

                </div>
              ))}

            </div>
          )}

        </div>

      </main>
    </div>
  );
};

export default AdminCategories;