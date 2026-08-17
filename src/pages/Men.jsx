import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import api from "../services/api";

const Men = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products/products/");

      const menProducts = response.data.filter(
        (product) => product.category_name === "Men's Fashion"
      );

      setProducts(menProducts);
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
            Men's Fashion
          </h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl"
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

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Men;