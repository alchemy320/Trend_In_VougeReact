import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const response = await api.get("/products/products/");

      // Display the first 4 products as trending
      setProducts(response.data.slice(0, 4));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-pink-600 font-semibold uppercase">
              Trending
            </p>

            <h2 className="text-4xl font-bold">
              Trending This Week
            </h2>
          </div>

          <Link
            to="/products"
            className="text-pink-600 font-semibold hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group bg-gray-50 rounded-3xl overflow-hidden shadow hover:shadow-xl transition"
            >

              <div className="overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                />

              </div>

              <div className="p-5">

                <span className="text-pink-600 text-sm font-semibold">
                  Trending
                </span>

                <h3 className="text-xl font-bold mt-2">
                  {product.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  {product.category_name}
                </p>

                <p className="text-2xl text-pink-600 font-bold mt-4">
                  KSh {Number(product.price).toLocaleString()}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
};

export default TrendingProducts;