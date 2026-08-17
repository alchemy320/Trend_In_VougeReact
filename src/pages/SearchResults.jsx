import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../services/api";

const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    searchProducts();
  }, [query]);

  const searchProducts = async () => {
    try {
      const response = await api.get(
        `/products/products/?search=${query}`
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Searching...
      </div>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          Search Results for "{query}"
        </h1>

        {products.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <h2 className="text-3xl font-bold">
              No products found
            </h2>

            <p className="text-gray-500 mt-4">
              Try searching for another product.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-5">

                  <h2 className="font-bold text-xl">
                    {product.name}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {product.category_name}
                  </p>

                  <p className="text-pink-600 font-bold text-xl mt-3">
                    KSh {Number(product.price).toLocaleString()}
                  </p>

                </div>

              </Link>

            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default SearchResults;