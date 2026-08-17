import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import api from "../services/api";

const Shoes = () => {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShoes();
  }, []);

  const fetchShoes = async () => {
    try {
      const response = await api.get("/products/products/");

      const allProducts = response.data;

      // Only show products in the Shoes category
      const shoeProducts = allProducts.filter(
        (product) =>
          product.category_name?.toLowerCase() === "shoes"
      );

      setShoes(shoeProducts);
    } catch (error) {
      console.error("Error loading shoes:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-12">

        <div className="max-w-7xl mx-auto px-6">

          {/* PAGE TITLE */}

          <h1 className="text-5xl font-bold mb-10">
            Shoes
          </h1>

          {/* LOADING */}

          {loading ? (

            <div className="text-center py-20">
              <p className="text-xl text-gray-500">
                Loading shoes...
              </p>
            </div>

          ) : shoes.length === 0 ? (

            <div className="text-center py-20">

              <h2 className="text-3xl font-bold">
                No Shoes Available
              </h2>

              <p className="text-gray-500 mt-3">
                Check back soon for new shoes.
              </p>

            </div>

          ) : (

            /* PRODUCT GRID */

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {shoes.map((product) => (

                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 block"
                >

                  {/* PRODUCT IMAGE */}

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover"
                  />

                  {/* PRODUCT INFORMATION */}

                  <div className="p-5">

                    <span className="text-sm font-semibold text-pink-600">
                      Shoes
                    </span>

                    <h2 className="text-2xl font-bold mt-2">
                      {product.name}
                    </h2>

                    <p className="text-pink-600 font-bold text-2xl mt-3">
                      KSh {Number(product.price).toLocaleString()}
                    </p>

                  </div>

                </Link>

              ))}

            </div>

          )}

        </div>

      </section>
    </>
  );
};

export default Shoes;