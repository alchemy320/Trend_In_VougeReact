import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { CartContext } from "../context/CartContext";

const Wishlist = () => {
  const { addToCart } = useContext(CartContext);

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = () => {
    const items =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(items);
  };

  const removeItem = (id) => {
    const updated = wishlist.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updated)
    );

    setWishlist(updated);
  };

  const moveToCart = (product) => {
    addToCart(product);

    removeItem(product.id);

    alert(`${product.name} moved to cart.`);
  };

  return (
    <section className="bg-gray-100 min-h-screen py-12">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold mb-10 flex items-center gap-3">
          <FiHeart className="text-pink-600" />
          My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-20 text-center">

            <FiHeart
              size={70}
              className="mx-auto text-pink-600 mb-6"
            />

            <h2 className="text-3xl font-bold">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Save products you love and they'll appear here.
            </p>

            <Link
              to="/"
              className="inline-block mt-8 bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-xl"
            >
              Continue Shopping
            </Link>

          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {wishlist.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden"
              >

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-6">

                  <h2 className="text-2xl font-bold">
                    {product.name}
                  </h2>

                  <p className="text-pink-600 text-2xl font-bold mt-3">
                    KSh {Number(product.price).toLocaleString()}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mt-6">

                    <button
                      onClick={() => moveToCart(product)}
                      className="bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl flex justify-center items-center gap-2"
                    >
                      <FiShoppingCart />
                      Cart
                    </button>

                    <button
                      onClick={() => removeItem(product.id)}
                      className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white py-3 rounded-xl flex justify-center items-center gap-2"
                    >
                      <FiTrash2 />
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </section>
  );
};

export default Wishlist;