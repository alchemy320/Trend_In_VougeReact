import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import api from "../services/api";

const Women = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products/products/");

      const womenProducts = response.data.filter(
        (product) => product.category_name === "Women's Fashion"
      );

      setProducts(womenProducts);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-12">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold mb-10">
            Women's Fashion
          </h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition hover:-translate-y-2"
              >

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-5">

                  <h2 className="text-xl font-bold">
                    {product.name}
                  </h2>

                  <p className="text-pink-600 text-2xl font-bold mt-3">
                    KSh {Number(product.price).toLocaleString()}
                  </p>

                </div>

              </Link>

            ))}

          </div>

          {products.length === 0 && (
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-gray-600">
                No Women's Fashion products available.
              </h2>
            </div>
          )}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Women;