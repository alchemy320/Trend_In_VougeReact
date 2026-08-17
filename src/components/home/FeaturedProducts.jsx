import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products/products/");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 text-center">
        <h2 className="text-2xl font-semibold">
          Loading Products...
        </h2>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="block"
            >
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition duration-300">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-5">

                  <h3 className="font-bold text-xl">
                    {product.name}
                  </h3>

                  <p className="text-pink-600 font-semibold mt-2">
                    KSh {Number(product.price).toLocaleString()}
                  </p>

                  <button
                    className="mt-5 w-full bg-black text-white py-3 rounded-xl hover:bg-pink-600 transition"
                  >
                    View Product
                  </button>

                </div>

              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;