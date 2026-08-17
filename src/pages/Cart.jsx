import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    subtotal,
    deliveryFee,
    totalPrice,
  } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <h2 className="text-3xl font-semibold mb-5">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
            <Link
              to="/"
              className="bg-pink-600 text-white px-8 py-4 rounded-xl hover:bg-pink-700 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize || "default"}`}
                  className="bg-white rounded-3xl shadow-md p-5 flex gap-6 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-40 h-40 object-cover rounded-2xl"
                  />

                  <div className="flex-1">
                    <h2 className="text-2xl font-bold">{item.name}</h2>

                    {item.selectedSize && (
                      <p className="text-gray-500 text-sm mt-1">Size: {item.selectedSize}</p>
                    )}

                    <p className="text-pink-600 font-bold mt-2">
                      KSh {Number(item.price).toLocaleString()}
                    </p>

                    <div className="flex items-center gap-4 mt-5">
                      <button
                        onClick={() => decreaseQuantity(item.id, item.selectedSize)}
                        className="bg-gray-200 w-10 h-10 rounded-full text-xl"
                      >
                        -
                      </button>

                      <span className="text-xl">{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id, item.selectedSize)}
                        className="bg-gray-200 w-10 h-10 rounded-full text-xl"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id, item.selectedSize)}
                    className="bg-red-500 text-white px-5 py-3 rounded-xl hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-3xl shadow-lg p-8 h-fit">
              <h2 className="text-3xl font-bold mb-8">Order Summary</h2>

              <div className="flex justify-between mb-4">
                <span>Subtotal</span>
                <span>KSh {Number(subtotal).toLocaleString()}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : `KSh ${Number(deliveryFee).toLocaleString()}`}</span>
              </div>

              <hr className="my-6" />

              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span>KSh {Number(totalPrice).toLocaleString()}</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-8 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl text-lg font-semibold transition"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/"
                className="block text-center mt-5 text-pink-600 font-semibold hover:underline"
              >
                Continue Shopping
              </Link>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
