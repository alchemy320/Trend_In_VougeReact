import { useEffect, useState, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import api from "../services/api";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Products = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // GET CATEGORY FROM URL
  // ==========================================

  const selectedCategory = searchParams.get("category");

  // ==========================================
  // LOAD PRODUCTS
  // ==========================================

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await api.get("/products/products/");

      setProducts(response.data);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FILTER PRODUCTS BY CATEGORY
  // ==========================================

  const filteredProducts = selectedCategory
    ? products.filter(
        (product) =>
          product.category_name?.toLowerCase() ===
          selectedCategory.toLowerCase()
      )
    : products;

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = (product) => {
    if (!token) {
      alert("Please login to add products to your cart.");
      navigate("/login");
      return;
    }

    addToCart(product);

    alert(`${product.name} added to your cart!`);
  };

  // ==========================================
  // BUY NOW
  // ==========================================

  const handleBuyNow = (product) => {
    if (!token) {
      alert("Please login to purchase products.");
      navigate("/login");
      return;
    }

    navigate(`/product/${product.id}`);
  };

  // ==========================================
  // PAGE TITLE
  // ==========================================

  const pageTitle = selectedCategory
    ? selectedCategory
    : "Shop Collection";

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">

        {/* NAVBAR */}
        <Navbar />

        {/* LOADING CONTENT */}
        <main className="min-h-[70vh] flex items-center justify-center px-6">

          <div className="text-center">

            <div className="w-14 h-14 border-4 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h2 className="text-2xl font-bold mt-6">
              Loading Shop Collection...
            </h2>

            <p className="text-gray-500 mt-2">
              Please wait while we load our latest fashion.
            </p>

          </div>

        </main>

        {/* FOOTER */}
        <Footer />

      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ==================================================
          NAVBAR
      ================================================== */}

      <Navbar />

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <main className="py-12">

        <div className="max-w-7xl mx-auto px-6">

          {/* ==================================================
              PAGE HEADER
          ================================================== */}

          <div className="mb-10">

            <p className="text-pink-600 font-semibold uppercase tracking-wider">
              Trendy InVogue
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2">
              {pageTitle}
            </h1>

            <p className="text-gray-500 text-lg mt-3">
              Discover our latest fashion collections and trending styles.
            </p>

          </div>

          {/* ==================================================
              CATEGORY INDICATOR
          ================================================== */}

          {selectedCategory && (
            <div className="mb-8 flex items-center justify-between bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-4">

              <div>

                <p className="text-sm text-gray-500">
                  Showing category
                </p>

                <p className="font-bold text-lg text-pink-600">
                  {selectedCategory}
                </p>

              </div>

              <button
                type="button"
                onClick={() => navigate("/products")}
                className="text-sm font-semibold text-gray-700 hover:text-pink-600 transition"
              >
                View All Products
              </button>

            </div>
          )}

          {/* ==================================================
              NO PRODUCTS
          ================================================== */}

          {filteredProducts.length === 0 ? (

            <div className="bg-white rounded-3xl shadow-lg py-20 px-6 text-center">

              <div className="w-20 h-20 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto">

                <span className="text-3xl">
                  🛍️
                </span>

              </div>

              <h2 className="text-3xl font-bold mt-6">
                No Products Found
              </h2>

              <p className="text-gray-500 mt-3 max-w-md mx-auto">
                There are currently no products in this category.
                Please check another collection.
              </p>

              {selectedCategory && (
                <button
                  type="button"
                  onClick={() => navigate("/products")}
                  className="inline-flex items-center justify-center mt-7 bg-pink-600 hover:bg-pink-700 text-white px-7 py-3 rounded-xl font-semibold transition"
                >
                  View All Products
                </button>
              )}

            </div>

          ) : (

            /* ==================================================
               PRODUCT GRID
            ================================================== */

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {filteredProducts.map((product) => (

                <div
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
                >

                  {/* ==================================================
                      PRODUCT IMAGE
                  ================================================== */}

                  <div
                    className="cursor-pointer overflow-hidden"
                    onClick={() =>
                      navigate(`/product/${product.id}`)
                    }
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-72 object-cover hover:scale-105 transition duration-500"
                    />

                  </div>

                  {/* ==================================================
                      PRODUCT INFORMATION
                  ================================================== */}

                  <div className="p-5">

                    {/* CATEGORY */}

                    <p className="text-pink-600 text-sm font-semibold mb-2">
                      {product.category_name}
                    </p>

                    {/* NAME */}

                    <h2
                      className="text-2xl font-bold cursor-pointer hover:text-pink-600 transition"
                      onClick={() =>
                        navigate(`/product/${product.id}`)
                      }
                    >
                      {product.name}
                    </h2>

                    {/* DESCRIPTION */}

                    <p className="text-gray-500 mt-2 line-clamp-2">
                      {product.description}
                    </p>

                    {/* PRICE */}

                    <p className="text-pink-600 font-bold text-2xl mt-4">
                      KSh {Number(product.price).toLocaleString()}
                    </p>

                    {/* ==================================================
                        BUTTONS
                    ================================================== */}

                    <div className="flex gap-3 mt-5">

                      {/* VIEW */}

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/product/${product.id}`)
                        }
                        className="flex-1 bg-black hover:bg-gray-800 text-white py-3 rounded-xl font-semibold transition"
                      >
                        View
                      </button>

                      {/* ADD TO CART */}

                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(product)
                        }
                        className="flex-1 bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-semibold transition"
                      >
                        Add to Cart
                      </button>

                    </div>

                    {/* ==================================================
                        BUY NOW
                    ================================================== */}

                    <button
                      type="button"
                      onClick={() =>
                        handleBuyNow(product)
                      }
                      className="w-full mt-3 border-2 border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white py-3 rounded-xl font-semibold transition"
                    >
                      Buy Now
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>

      {/* ==================================================
          FOOTER
      ================================================== */}

      <Footer />

    </div>
  );
};

export default Products;