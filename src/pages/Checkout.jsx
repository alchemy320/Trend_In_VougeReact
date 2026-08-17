import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiCreditCard,
  FiMapPin,
  FiPhone,
  FiShoppingBag,
  FiCheckCircle,
} from "react-icons/fi";

import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    deliveryFee,
    totalPrice,
  } = useContext(CartContext);

  const { token } = useContext(AuthContext);

  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");

  const [loading, setLoading] = useState(false);
  const [paymentSent, setPaymentSent] = useState(false);
  const [orderId, setOrderId] = useState(null);

  // ==========================================
  // LOGIN PROTECTION
  // ==========================================

  if (!token) {
    return (
      <section className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">

          <FiCreditCard
            size={55}
            className="mx-auto text-pink-600"
          />

          <h1 className="text-3xl font-bold mt-6">
            Login Required
          </h1>

          <p className="text-gray-500 mt-4">
            Please login or create an account before
            continuing to checkout.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-8 w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-semibold transition"
          >
            Login / Create Account
          </button>

        </div>
      </section>
    );
  }

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (!cartItems || cartItems.length === 0) {
    return (
      <section className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">

          <FiShoppingBag
            size={55}
            className="mx-auto text-pink-600"
          />

          <h1 className="text-3xl font-bold mt-6">
            Your Cart Is Empty
          </h1>

          <p className="text-gray-500 mt-3">
            Add some products to your cart before
            proceeding to checkout.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-8 w-full bg-black hover:bg-pink-600 text-white py-4 rounded-xl font-semibold transition"
          >
            Continue Shopping
          </button>

        </div>
      </section>
    );
  }

  // ==========================================
  // FORMAT PHONE NUMBER
  // ==========================================

  const formatPhoneNumber = (value) => {
    let cleaned = String(value)
      .replace(/\s+/g, "")
      .replace(/-/g, "");

    // 07XXXXXXXX → 2547XXXXXXXX
    if (cleaned.startsWith("07")) {
      cleaned = "254" + cleaned.substring(1);
    }

    // +2547XXXXXXXX → 2547XXXXXXXX
    if (cleaned.startsWith("+254")) {
      cleaned = cleaned.substring(1);
    }

    // 7XXXXXXXX → 2547XXXXXXXX
    if (
      cleaned.startsWith("7") &&
      cleaned.length === 9
    ) {
      cleaned = "254" + cleaned;
    }

    return cleaned;
  };

  // ==========================================
  // PAY WITH M-PESA
  // ==========================================

  const handlePayNow = async (e) => {
    e.preventDefault();

    // ------------------------------------------
    // VALIDATE FULL NAME
    // ------------------------------------------

    if (!fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    // ------------------------------------------
    // VALIDATE PHONE
    // ------------------------------------------

    if (!phoneNumber.trim()) {
      alert("Please enter your M-Pesa phone number.");
      return;
    }

    const formattedPhone =
      formatPhoneNumber(phoneNumber);

    console.log(
      "FORMATTED PHONE:",
      formattedPhone
    );

    if (!/^254\d{9}$/.test(formattedPhone)) {
      alert(
        "Please enter a valid Kenyan phone number, for example 0712345678."
      );
      return;
    }

    // ------------------------------------------
    // VALIDATE ADDRESS
    // ------------------------------------------

    if (!address.trim()) {
      alert("Please enter your delivery address.");
      return;
    }

    // ------------------------------------------
    // VALIDATE TOTAL
    // ------------------------------------------

    if (!totalPrice || Number(totalPrice) <= 0) {
      alert("Your cart total is invalid.");
      return;
    }

    // ------------------------------------------
    // VALIDATE CART
    // ------------------------------------------

    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    setLoading(true);
    setPaymentSent(false);

    try {

      // ========================================
      // STEP 1
      // CREATE ORDER
      // ========================================

      const orderData = {
        orderitems: cartItems.map((item) => ({
          product_id: item.id,
          quantity: Number(item.quantity) || 1,
        })),
      };

      console.log(
        "CREATING ORDER:",
        orderData
      );

      const orderResponse = await api.post(
        "/orders/orders/",
        orderData
      );

      console.log(
        "ORDER CREATED:",
        orderResponse.data
      );

      const createdOrderId =
        orderResponse.data.id;

      if (!createdOrderId) {
        throw new Error(
          "Order was created but no order ID was returned."
        );
      }

      setOrderId(createdOrderId);

      console.log(
        "CREATED ORDER ID:",
        createdOrderId
      );

      // ========================================
      // STEP 2
      // SEND M-PESA STK PUSH
      // ========================================

      const paymentData = {
        order_id: createdOrderId,
        amount: Math.round(Number(totalPrice)),
        phone_number: formattedPhone,
        account_reference:
          `TRENDY-ORDER-${createdOrderId}`,
        description:
          `Payment for Trendy InVogue order #${createdOrderId}`,
      };

      console.log(
        "SENDING PAYMENT DATA:",
        paymentData
      );

      const paymentResponse = await api.post(
        "/payments/mpesa/stk-push/",
        paymentData
      );

      console.log(
        "M-PESA RESPONSE:",
        paymentResponse.data
      );

      // ========================================
      // STEP 3
      // CHECK RESPONSE
      // ========================================

      if (paymentResponse.data.success) {

        setPaymentSent(true);

        alert(
          "M-Pesa payment request sent! Please check your phone and enter your M-Pesa PIN."
        );

      } else {

        alert(
          paymentResponse.data.message ||
          "M-Pesa payment could not be started."
        );
      }

    } catch (error) {

      console.error(
        "CHECKOUT / PAYMENT ERROR:",
        error
      );

      if (error.response) {

        console.error(
          "SERVER RESPONSE:",
          error.response.data
        );

        alert(
          error.response.data.error ||
          error.response.data.message ||
          error.response.data.detail ||
          "The payment request was rejected."
        );

      } else {

        alert(
          error.message ||
          "Could not connect to the payment server. Please try again."
        );
      }

    } finally {

      setLoading(false);

    }
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <section className="min-h-screen bg-gray-50 py-12">

      <div className="max-w-7xl mx-auto px-6">

        {/* BACK BUTTON */}

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold mb-8"
        >
          <FiArrowLeft />
          Back
        </button>

        {/* TITLE */}

        <div className="mb-10">

          <p className="uppercase tracking-widest text-pink-600 font-semibold">
            Secure Checkout
          </p>

          <h1 className="text-5xl font-bold mt-2">
            Complete Your Order
          </h1>

          <p className="text-gray-500 mt-3">
            Enter your delivery details and pay securely
            using M-Pesa.
          </p>

        </div>

        {/* PAYMENT SUCCESS */}

        {paymentSent && (
          <div className="mb-8 bg-green-50 border border-green-200 rounded-2xl p-6 flex items-start gap-4">

            <FiCheckCircle
              size={28}
              className="text-green-600 mt-1"
            />

            <div>

              <h3 className="font-bold text-green-800 text-lg">
                M-Pesa Request Sent
              </h3>

              <p className="text-green-700 mt-1">
                Check your phone for the M-Pesa prompt
                and enter your M-Pesa PIN to complete
                the payment.
              </p>

              {orderId && (
                <p className="text-green-700 mt-2 font-semibold">
                  Order #{orderId}
                </p>
              )}

            </div>

          </div>
        )}

        {/* CHECKOUT GRID */}

        <div className="grid lg:grid-cols-3 gap-10">

          {/* CUSTOMER INFORMATION */}

          <div className="lg:col-span-2">

            <form
              onSubmit={handlePayNow}
              className="bg-white rounded-3xl shadow-xl p-8"
            >

              <h2 className="text-2xl font-bold mb-8">
                Delivery Information
              </h2>

              {/* FULL NAME */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  Full Name
                </label>

                <div className="relative">

                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 rounded-xl p-4 pl-12 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />

                  <FiShoppingBag
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                </div>

              </div>

              {/* PHONE */}

              <div className="mb-6">

                <label className="block font-semibold mb-2">
                  M-Pesa Phone Number
                </label>

                <div className="relative">

                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) =>
                      setPhoneNumber(e.target.value)
                    }
                    placeholder="07XXXXXXXX"
                    autoComplete="tel"
                    className="w-full border border-gray-300 rounded-xl p-4 pl-12 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />

                  <FiPhone
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                </div>

                <p className="text-sm text-gray-500 mt-2">
                  You will receive an M-Pesa payment prompt
                  on this number.
                </p>

              </div>

              {/* ADDRESS */}

              <div className="mb-8">

                <label className="block font-semibold mb-2">
                  Delivery Address
                </label>

                <div className="relative">

                  <textarea
                    value={address}
                    onChange={(e) =>
                      setAddress(e.target.value)
                    }
                    placeholder="Enter your delivery location"
                    rows="4"
                    className="w-full border border-gray-300 rounded-xl p-4 pl-12 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />

                  <FiMapPin
                    className="absolute left-4 top-5 text-gray-400"
                  />

                </div>

              </div>

              {/* PAYMENT METHOD */}

              <div className="border rounded-2xl p-6 bg-gray-50">

                <div className="flex items-center gap-4">

                  <div className="bg-green-100 p-3 rounded-xl">

                    <FiCreditCard
                      size={25}
                      className="text-green-600"
                    />

                  </div>

                  <div>

                    <h3 className="font-bold text-lg">
                      M-Pesa
                    </h3>

                    <p className="text-gray-500 text-sm">
                      Pay securely using M-Pesa.
                    </p>

                  </div>

                </div>

              </div>

              {/* PAY BUTTON */}

              <button
                type="submit"
                disabled={loading || paymentSent}
                className="mt-8 w-full bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-3"
              >

                <FiCreditCard size={22} />

                {loading
                  ? "Creating Order & Sending M-Pesa..."
                  : paymentSent
                  ? "M-Pesa Request Sent"
                  : `Pay KSh ${Number(
                      totalPrice
                    ).toLocaleString()}`}

              </button>

            </form>

          </div>

          {/* ORDER SUMMARY */}

          <div>

            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-6">

              <h2 className="text-2xl font-bold mb-8">
                Order Summary
              </h2>

              <div className="space-y-5">

                {cartItems.map((item) => (

                  <div
                    key={`${item.id}-${item.selectedSize || "default"}`}
                    className="flex gap-4"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />

                    <div className="flex-1">

                      <h3 className="font-semibold">
                        {item.name}
                      </h3>

                      {item.selectedSize && (
                        <p className="text-sm text-gray-500">
                          Size: {item.selectedSize}
                        </p>
                      )}

                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-pink-600 font-bold mt-1">
                        KSh{" "}
                        {(
                          Number(item.price) *
                          item.quantity
                        ).toLocaleString()}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              <div className="border-t my-6"></div>

              {/* SUBTOTAL */}

              <div className="flex justify-between mb-4">

                <span className="text-gray-500">
                  Subtotal
                </span>

                <span className="font-semibold">
                  KSh{" "}
                  {Number(
                    subtotal
                  ).toLocaleString()}
                </span>

              </div>

              {/* DELIVERY */}

              <div className="flex justify-between mb-4">

                <span className="text-gray-500">
                  Delivery
                </span>

                <span className="font-semibold">

                  {deliveryFee === 0
                    ? "FREE"
                    : `KSh ${Number(
                        deliveryFee
                      ).toLocaleString()}`}

                </span>

              </div>

              {/* TOTAL */}

              <div className="border-t pt-5 flex justify-between">

                <span className="text-xl font-bold">
                  Total
                </span>

                <span className="text-2xl font-bold text-pink-600">
                  KSh{" "}
                  {Number(
                    totalPrice
                  ).toLocaleString()}
                </span>

              </div>

              {/* ORDER ID */}

              {orderId && (
                <div className="mt-6 bg-green-50 rounded-2xl p-4">

                  <p className="text-sm text-green-700">
                    Order created successfully
                  </p>

                  <p className="font-bold text-green-800">
                    Order #{orderId}
                  </p>

                </div>
              )}

              {/* SECURITY */}

              <div className="mt-8 bg-gray-100 rounded-2xl p-5">

                <p className="text-sm text-gray-600">
                  🔒 Your payment information is handled
                  securely. You will confirm the M-Pesa
                  transaction using your M-Pesa PIN.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Checkout;