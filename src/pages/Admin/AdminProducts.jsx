import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiEdit,
  FiPlus,
  FiTrash2,
  FiPackage,
  FiX,
} from "react-icons/fi";

import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";

const AdminProducts = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================================
  // FORM DATA
  // ==========================================

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: null,
  });

  // ==========================================
  // LOAD PRODUCTS AND CATEGORIES
  // ==========================================

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [productsResponse, categoriesResponse] =
        await Promise.all([
          api.get("/products/products/"),
          api.get("/products/categories/"),
        ]);

      setProducts(productsResponse.data);
      setCategories(categoriesResponse.data);

    } catch (err) {
      console.error("Admin products error:", err);
      console.error("Backend response:", err.response?.data);

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        setError(
          "You are not authorized to manage products."
        );
      } else {
        setError(
          "Unable to load products and categories."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadData();
  }, [token, navigate]);

  // ==========================================
  // FORM INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: files ? files[0] : value,
    }));
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      description: "",
      image: null,
    });

    setEditingProduct(null);
    setShowForm(false);
  };

  // ==========================================
  // OPEN ADD FORM
  // ==========================================

  const handleAddProduct = () => {
    setSuccess("");
    setError("");

    setEditingProduct(null);

    setFormData({
      name: "",
      category: "",
      price: "",
      description: "",
      image: null,
    });

    setShowForm(true);
  };

  // ==========================================
  // OPEN EDIT FORM
  // ==========================================

  const handleEditProduct = (product) => {
    setSuccess("");
    setError("");

    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: product.price || "",
      description: product.description || "",
      image: null,
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // SAVE PRODUCT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Basic validation
    if (!formData.name.trim()) {
      setError("Please enter a product name.");
      return;
    }

    if (!formData.category) {
      setError("Please select a category.");
      return;
    }

    if (!formData.price) {
      setError("Please enter a product price.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please enter a product description.");
      return;
    }

    setSaving(true);

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append(
        "description",
        formData.description
      );

      // Only send image when one was selected
      if (formData.image) {
        data.append("image", formData.image);
      }

      if (editingProduct) {
        // ======================================
        // UPDATE PRODUCT
        // ======================================

        await api.put(
          `/products/products/${editingProduct.id}/`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        setSuccess(
          "Product updated successfully."
        );
      } else {
        // ======================================
        // CREATE PRODUCT
        // ======================================

        await api.post(
          "/products/products/",
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        setSuccess(
          "Product added successfully."
        );
      }

      resetForm();

      await loadData();

    } catch (err) {
      console.error(
        "Save product error:",
        err
      );

      console.error(
        "Backend response:",
        err.response?.data
      );

      const backendError = err.response?.data;

      if (typeof backendError === "object") {
        const messages = Object.entries(
          backendError
        )
          .map(([field, message]) => {
            if (Array.isArray(message)) {
              return `${field}: ${message.join(", ")}`;
            }

            return `${field}: ${message}`;
          })
          .join(" | ");

        setError(
          messages || "Unable to save product."
        );
      } else {
        setError(
          backendError ||
            "Unable to save product."
        );
      }

    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // DELETE PRODUCT
  // ==========================================

  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      await api.delete(
        `/products/products/${product.id}/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(
        "Product deleted successfully."
      );

      await loadData();

    } catch (err) {
      console.error(
        "Delete product error:",
        err
      );

      setError(
        err.response?.data?.detail ||
          "Unable to delete product."
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">

          <div className="w-12 h-12 border-4 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="mt-4 text-gray-600 font-semibold">
            Loading Products...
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

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <header className="bg-gray-950 text-white px-6 py-5 shadow-lg">

        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <div>

            <p className="text-pink-500 uppercase tracking-widest text-sm font-semibold">
              Trendy InVogue
            </p>

            <h1 className="text-3xl font-bold mt-1">
              Product Management
            </h1>

          </div>

          <button
            onClick={() => navigate("/admin")}
            className="flex items-center gap-2 bg-white text-gray-900 hover:bg-gray-100 px-5 py-3 rounded-xl font-semibold transition"
          >
            <FiArrowLeft />
            Dashboard
          </button>

        </div>

      </header>

      {/* ====================================== */}
      {/* CONTENT */}
      {/* ====================================== */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* ==================================== */}
        {/* TITLE */}
        {/* ==================================== */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div>

            <p className="text-pink-600 font-semibold uppercase tracking-widest">
              Store Management
            </p>

            <h2 className="text-4xl font-bold mt-2">
              Products
            </h2>

            <p className="text-gray-500 mt-2">
              Add, edit and remove products from your store.
            </p>

          </div>

          <button
            onClick={handleAddProduct}
            className="flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-6 py-4 rounded-xl font-bold transition"
          >
            <FiPlus size={20} />
            Add Product
          </button>

        </div>

        {/* ==================================== */}
        {/* MESSAGES */}
        {/* ==================================== */}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6">
            {success}
          </div>
        )}

        {/* ==================================== */}
        {/* PRODUCT FORM */}
        {/* ==================================== */}

        {showForm && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

            <div className="flex items-center justify-between mb-8">

              <div>

                <h3 className="text-2xl font-bold">
                  {editingProduct
                    ? "Edit Product"
                    : "Add New Product"}
                </h3>

                <p className="text-gray-500 mt-1">
                  Enter the product information below.
                </p>

              </div>

              <button
                onClick={resetForm}
                className="bg-gray-100 hover:bg-gray-200 p-3 rounded-xl transition"
              >
                <FiX size={22} />
              </button>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="grid md:grid-cols-2 gap-6">

                {/* PRODUCT NAME */}

                <div>

                  <label className="block font-semibold mb-2">
                    Product Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Designer Sneakers"
                    className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-pink-500"
                  />

                </div>

                {/* CATEGORY */}

                <div>

                  <label className="block font-semibold mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-pink-500 bg-white"
                  >

                    <option value="">
                      Select Category
                    </option>

                    {categories.map((category) => (

                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name}
                      </option>

                    ))}

                  </select>

                </div>

                {/* PRICE */}

                <div>

                  <label className="block font-semibold mb-2">
                    Price (KSh)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    placeholder="e.g. 3800"
                    className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-pink-500"
                  />

                </div>

                {/* IMAGE */}

                <div>

                  <label className="block font-semibold mb-2">
                    Product Image
                  </label>

                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-xl p-3 bg-white"
                  />

                  {editingProduct && (
                    <p className="text-sm text-gray-500 mt-2">
                      Leave empty to keep the current image.
                    </p>
                  )}

                </div>

              </div>

              {/* DESCRIPTION */}

              <div className="mt-6">

                <label className="block font-semibold mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Describe the product..."
                  className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-pink-500"
                />

              </div>

              {/* BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-4 mt-8">

                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold transition"
                >
                  {saving
                    ? "Saving..."
                    : editingProduct
                    ? "Update Product"
                    : "Add Product"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="sm:w-40 bg-gray-200 hover:bg-gray-300 text-gray-800 py-4 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>
        )}

        {/* ==================================== */}
        {/* PRODUCT LIST */}
        {/* ==================================== */}

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          <div className="p-8 border-b">

            <div className="flex items-center gap-3">

              <div className="bg-pink-100 p-3 rounded-xl">

                <FiPackage
                  size={24}
                  className="text-pink-600"
                />

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  All Products
                </h3>

                <p className="text-gray-500">
                  {products.length} product
                  {products.length === 1
                    ? ""
                    : "s"} in your store
                </p>

              </div>

            </div>

          </div>

          {products.length === 0 ? (

            <div className="text-center py-16 px-6">

              <FiPackage
                size={55}
                className="mx-auto text-gray-300"
              />

              <h3 className="text-xl font-bold mt-5">
                No Products Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Add your first product to the store.
              </p>

              <button
                onClick={handleAddProduct}
                className="mt-6 bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl font-semibold"
              >
                Add Product
              </button>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="text-left px-6 py-4 font-semibold">
                      Product
                    </th>

                    <th className="text-left px-6 py-4 font-semibold">
                      Category
                    </th>

                    <th className="text-left px-6 py-4 font-semibold">
                      Price
                    </th>

                    <th className="text-right px-6 py-4 font-semibold">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {products.map((product) => (

                    <tr
                      key={product.id}
                      className="border-t hover:bg-gray-50"
                    >

                      {/* PRODUCT */}

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-4">

                          {product.image ? (

                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-16 h-16 rounded-xl object-cover"
                            />

                          ) : (

                            <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center">

                              <FiPackage className="text-gray-400" />

                            </div>

                          )}

                          <div>

                            <p className="font-bold">
                              {product.name}
                            </p>

                            <p className="text-sm text-gray-500">
                              ID: {product.id}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CATEGORY */}

                      <td className="px-6 py-5 text-gray-600">

                        {product.category_name ||
                          categories.find(
                            (category) =>
                              category.id ===
                              product.category
                          )?.name ||
                          "—"}

                      </td>

                      {/* PRICE */}

                      <td className="px-6 py-5 font-bold">

                        KSh{" "}
                        {Number(
                          product.price || 0
                        ).toLocaleString()}

                      </td>

                      {/* ACTIONS */}

                      <td className="px-6 py-5">

                        <div className="flex justify-end gap-3">

                          <button
                            onClick={() =>
                              handleEditProduct(
                                product
                              )
                            }
                            className="bg-blue-100 text-blue-700 hover:bg-blue-200 p-3 rounded-xl transition"
                            title="Edit product"
                          >
                            <FiEdit size={18} />
                          </button>

                          <button
                            onClick={() =>
                              handleDeleteProduct(
                                product
                              )
                            }
                            className="bg-red-100 text-red-700 hover:bg-red-200 p-3 rounded-xl transition"
                            title="Delete product"
                          >
                            <FiTrash2 size={18} />
                          </button>

                        </div>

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

export default AdminProducts;