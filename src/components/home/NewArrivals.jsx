import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products/products/");

      // Sort newest products first
      const sortedProducts = [...response.data].sort(
        (a, b) =>
          new Date(b.created_at) - new Date(a.created_at)
      );

      // Display only the 4 newest products
      setProducts(sortedProducts.slice(0, 4));
    } catch (error) {
      console.error("Error loading new arrivals:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* ========================= */}
        {/* SECTION HEADER */}
        {/* ========================= */}

        <div className="flex justify-between items-center mb-10">

          <div>
            <p className="uppercase text-pink-600 font-semibold tracking-wide">
              Latest Collection
            </p>

            <h2 className="text-4xl font-bold mt-1">
              New Arrivals
            </h2>
          </div>

          <Link
            to="/products"
            className="text-pink-600 font-semibold hover:text-pink-700 hover:underline transition"
          >
            Shop All →
          </Link>

        </div>

        {/* ========================= */}
        {/* LOADING */}
        {/* ========================= */}

        {loading && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">
              Loading new arrivals...
            </p>
          </div>
        )}

        {/* ========================= */}
        {/* PRODUCTS */}
        {/* ========================= */}

        {!loading && products.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-1"
              >

                {/* Product Image */}
                <div className="overflow-hidden">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover hover:scale-105 transition duration-500"
                  />

                </div>

                {/* Product Information */}
                <div className="p-5">

                  <span className="text-green-600 text-sm font-semibold">
                    NEW
                  </span>

                  <h3 className="text-xl font-bold mt-2">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {product.category_name}
                  </p>

                  <p className="text-2xl font-bold text-pink-600 mt-4">
                    KSh {Number(product.price).toLocaleString()}
                  </p>

                  <div className="mt-4 text-sm font-semibold text-gray-700">
                    View Product →
                  </div>

                </div>

              </Link>

            ))}

          </div>
        )}

        {/* ========================= */}
        {/* NO PRODUCTS */}
        {/* ========================= */}

        {!loading && products.length === 0 && (
          <div className="text-center py-16">

            <p className="text-gray-500 text-lg">
              No new arrivals available yet.
            </p>

          </div>
        )}

      </div>
    </section>
  );
};

export default NewArrivals;