import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FiPhone,
  FiShield,
  FiCheckCircle,
  FiHome,
  FiShoppingBag,
  FiArrowLeft,
} from "react-icons/fi";

import Footer from "../components/layout/Footer";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

const MpesaCheckout = () => {
  const { token } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  // ==================================================
  // PRODUCT
  // ==================================================

  const product = location.state?.product;

  const quantity = Number(location.state?.quantity) || 1;

  // ==================================================
  // STATE
  // ==================================================

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [orderId, setOrderId] = useState(null);

  // ==================================================
  // LOGIN PROTECTION
  // ==================================================

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  // ==================================================
  // NOT LOGGED IN
  // ==================================================

  if (!token) {
    return null;
  }

  // ==================================================
  // NO PRODUCT
  // ==================================================

  if (!product) {
    return (
      <>
        <section className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">

            <h1 className="text-3xl font-bold mb-4">
              No Product Selected
            </h1>

            <p className="text-gray-500 mb-6">
              Please select a product before going to checkout.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Continue Shopping
            </button>

          </div>
        </section>

        <Footer />
      </>
    );
  }

  // ==================================================
  // TOTAL
  // ==================================================

  const total = Number(product.price) * quantity;

  // ==================================================
  // FORMAT KENYAN PHONE NUMBER
  // ==================================================

  const formatPhoneNumber = (value) => {
    let cleaned = String(value)
      .trim()
      .replace(/\s+/g, "")
      .replace(/-/g, "");

    // +254712345678 -> 254712345678
    // +254112345678 -> 254112345678
    if (cleaned.startsWith("+254")) {
      cleaned = cleaned.substring(1);
    }

    // 0712345678 -> 254712345678
    // 0112345678 -> 254112345678
    if (/^0[17]\d{8}$/.test(cleaned)) {
      cleaned = "254" + cleaned.substring(1);
    }

    // 712345678 -> 254712345678
    // 112345678 -> 254112345678
    if (/^[17]\d{8}$/.test(cleaned)) {
      cleaned = "254" + cleaned;
    }

    return cleaned;
  };

  // ==================================================
  // PHONE CHANGE
  // ==================================================

  const handlePhoneChange = (e) => {
    setPhone(e.target.value);

    setError("");
    setMessage("");
  };

  // ==================================================
  // PAYMENT
  // ==================================================

  const handlePayment = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    // ==================================================
    // PREVENT DOUBLE CLICK
    // ==================================================

    if (loading) {
      return;
    }

    // ==================================================
    // VALIDATE PHONE
    // ==================================================

    const enteredPhone = String(phone).trim();

    if (!enteredPhone) {
      setError("Phone number is required.");
      return;
    }

    // ==================================================
    // FORMAT PHONE
    // ==================================================

    const formattedPhone = formatPhoneNumber(enteredPhone);

    console.log("PHONE FROM INPUT:", enteredPhone);
    console.log("FORMATTED PHONE:", formattedPhone);

    if (!/^254[17]\d{8}$/.test(formattedPhone)) {
      setError(
        "Please enter a valid Kenyan phone number, for example 0712345678 or 0112345678."
      );
      return;
    }

    // ==================================================
    // VALIDATE PRODUCT
    // ==================================================

    if (!product.id) {
      setError(
        "Product ID is missing. Please go back and select the product again."
      );

      console.error("PRODUCT WITHOUT ID:", product);

      return;
    }

    // ==================================================
    // VALIDATE QUANTITY
    // ==================================================

    if (!quantity || quantity < 1) {
      setError("Invalid product quantity.");
      return;
    }

    // ==================================================
    // VALIDATE TOTAL
    // ==================================================

    if (!total || total <= 0) {
      setError("Invalid payment amount.");
      return;
    }

    setLoading(true);

    try {
      // ==================================================
      // STEP 1 — CREATE ORDER
      // ==================================================

      console.log("====================================");
      console.log("CREATING ORDER...");
      console.log("PRODUCT ID:", product.id);
      console.log("QUANTITY:", quantity);
      console.log("TOTAL:", total);
      console.log("====================================");

      const orderPayload = {
        orderitems: [
          {
            product_id: Number(product.id),
            quantity: Number(quantity),
          },
        ],
      };

      console.log("ORDER PAYLOAD:", orderPayload);

      // IMPORTANT:
      // The backend endpoint is now /api/orders/
      // NOT /api/orders/orders/
      const orderResponse = await api.post(
        "/orders/",
        orderPayload
      );

      console.log("ORDER CREATED:", orderResponse.data);

      // ==================================================
      // GET ORDER ID
      // ==================================================

      const createdOrderId = orderResponse.data?.id;

      if (!createdOrderId) {
        throw new Error(
          "Order was created but Django did not return an order ID."
        );
      }

      setOrderId(createdOrderId);

      console.log("ORDER ID:", createdOrderId);

      // ==================================================
      // STEP 2 — SEND M-PESA STK PUSH
      // ==================================================

      const paymentPayload = {
        order_id: createdOrderId,
        amount: Math.round(total),
        phone_number: formattedPhone,
        account_reference: `TRENDY-ORDER-${createdOrderId}`,
        description: `Trendy InVogue Order #${createdOrderId}`,
      };

      console.log("====================================");
      console.log("SENDING M-PESA PAYMENT...");
      console.log("PAYMENT PAYLOAD:", paymentPayload);
      console.log("====================================");

      const paymentResponse = await api.post(
        "/payments/mpesa/stk-push/",
        paymentPayload
      );

      console.log(
        "M-PESA RESPONSE:",
        paymentResponse.data
      );

      // ==================================================
      // PAYMENT SUCCESS
      // ==================================================

      if (paymentResponse.data?.success) {
        setMessage(
          `Payment request sent successfully for Order #${createdOrderId}. Please check your phone and enter your M-Pesa PIN.`
        );

        setPhone("");

        console.log(
          "M-PESA STK PUSH SUCCESSFUL"
        );

        console.log(
          "CHECKOUT REQUEST ID:",
          paymentResponse.data?.checkout_request_id
        );
      } else {
        setError(
          paymentResponse.data?.message ||
          "M-Pesa payment could not be started."
        );
      }

    } catch (err) {
      console.error("====================================");
      console.error("PAYMENT ERROR:", err);
      console.error("====================================");

      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );

      console.error(
        "STATUS:",
        err.response?.status
      );

      const backendError = err.response?.data;

      // ==================================================
      // HANDLE ORDER VALIDATION ERROR
      // ==================================================

      if (backendError?.orderitems) {
        setError(
          Array.isArray(backendError.orderitems)
            ? backendError.orderitems.join(" ")
            : "There was a problem creating your order."
        );
      }

      // ==================================================
      // HANDLE ORDER ID ERROR
      // ==================================================

      else if (backendError?.order_id) {
        setError(
          Array.isArray(backendError.order_id)
            ? backendError.order_id[0]
            : backendError.order_id
        );
      }

      // ==================================================
      // HANDLE GENERAL BACKEND ERROR
      // ==================================================

      else if (backendError?.error) {
        setError(backendError.error);
      }

      else if (backendError?.detail) {
        setError(backendError.detail);
      }

      else if (backendError?.message) {
        setError(backendError.message);
      }

      // ==================================================
      // HANDLE HTTP 400
      // ==================================================

      else if (err.response?.status === 400) {
        setError(
          "The payment request was rejected. Please check your order and phone number."
        );
      }

      // ==================================================
      // HANDLE HTTP 401
      // ==================================================

      else if (err.response?.status === 401) {
        setError(
          "Your login session has expired. Please login again."
        );
      }

      // ==================================================
      // HANDLE HTTP 404
      // ==================================================

      else if (err.response?.status === 404) {
        setError(
          "Payment endpoint was not found. Please check the Django payment URL."
        );
      }

      // ==================================================
      // HANDLE HTTP 405
      // ==================================================

      else if (err.response?.status === 405) {
        setError(
          "The payment server rejected the request method. Please check the Django API endpoint."
        );
      }

      // ==================================================
      // HANDLE NETWORK ERROR
      // ==================================================

      else if (!err.response) {
        setError(
          "Could not connect to the payment server. Please make sure Django is running."
        );
      }

      // ==================================================
      // GENERAL ERROR
      // ==================================================

      else {
        setError(
          err.message ||
          "Payment failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // ==================================================
  // PAGE
  // ==================================================

  return (
    <>
      <main className="min-h-screen bg-gray-100 py-14">

        <div className="max-w-6xl mx-auto px-6">

          {/* ==================================================
              NAVIGATION BUTTONS
          ================================================== */}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">

            {/* BACK TO HOME */}

            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-xl shadow-md hover:shadow-lg hover:bg-gray-50 transition font-semibold"
            >
              <FiArrowLeft size={18} />
              <FiHome size={18} />
              Back to Home
            </button>

            {/* CONTINUE SHOPPING */}

            <button
              type="button"
              onClick={() => navigate("/products")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pink-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-pink-700 hover:shadow-lg transition font-semibold"
            >
              <FiShoppingBag size={18} />
              Continue Shopping
            </button>

          </div>

          {/* ==================================================
              HEADER
          ================================================== */}

          <div className="text-center mb-12">

            <p className="text-pink-600 font-semibold uppercase tracking-wider">
              Secure Payment
            </p>

            <h1 className="text-5xl font-bold mt-2">
              M-Pesa Checkout
            </h1>

            <p className="text-gray-500 mt-4">
              Complete your purchase securely using M-Pesa.
            </p>

          </div>

          {/* ==================================================
              GRID
          ================================================== */}

          <div className="grid lg:grid-cols-2 gap-10">

            {/* ==================================================
                PRODUCT
            ================================================== */}

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />

              <div className="p-8">

                <p className="text-pink-600 font-semibold text-sm uppercase">
                  Your Order
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {product.name}
                </h2>

                {product.category_name && (
                  <p className="text-gray-500 mt-3">
                    {product.category_name}
                  </p>
                )}

                <div className="border-t my-6"></div>

                {/* PRICE */}

                <div className="flex justify-between mb-4">

                  <span className="text-gray-500">
                    Price
                  </span>

                  <span className="font-semibold">
                    KSh{" "}
                    {Number(
                      product.price
                    ).toLocaleString()}
                  </span>

                </div>

                {/* QUANTITY */}

                <div className="flex justify-between mb-4">

                  <span className="text-gray-500">
                    Quantity
                  </span>

                  <span className="font-semibold">
                    {quantity}
                  </span>

                </div>

                <div className="border-t my-6"></div>

                {/* TOTAL */}

                <div className="flex justify-between items-center">

                  <span className="text-xl font-bold">
                    Total
                  </span>

                  <span className="text-3xl font-bold text-pink-600">
                    KSh{" "}
                    {total.toLocaleString()}
                  </span>

                </div>

                {/* ORDER ID */}

                {orderId && (
                  <div className="mt-6 bg-gray-50 rounded-xl p-4">

                    <div className="flex justify-between">

                      <span className="text-gray-500">
                        Order ID
                      </span>

                      <span className="font-bold">
                        #{orderId}
                      </span>

                    </div>

                  </div>
                )}

              </div>

            </div>

            {/* ==================================================
                PAYMENT
            ================================================== */}

            <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-10">

              <div className="flex items-center gap-3 mb-8">

                <div className="bg-green-100 p-3 rounded-full">

                  <FiShield
                    className="text-green-600"
                    size={25}
                  />

                </div>

                <div>

                  <h2 className="text-2xl font-bold">
                    Pay with M-Pesa
                  </h2>

                  <p className="text-gray-500 text-sm">
                    Secure M-Pesa payment
                  </p>

                </div>

              </div>

              <form onSubmit={handlePayment}>

                {/* PHONE */}

                <label className="block font-semibold mb-3">
                  M-Pesa Phone Number
                </label>

                <div className="relative mb-3">

                  <FiPhone
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />

                  <input
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="0712345678"
                    autoComplete="tel"
                    disabled={loading}
                    className="w-full border border-gray-300 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-pink-500 disabled:bg-gray-100"
                  />

                </div>

                <p className="text-sm text-gray-500 mb-8">
                  Enter the Safaricom number you want to
                  receive the M-Pesa payment request on.
                </p>

                {/* ERROR */}

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 mb-6">
                    {error}
                  </div>
                )}

                {/* SUCCESS */}

                {message && (
                  <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6 flex gap-3">

                    <FiCheckCircle
                      size={22}
                      className="flex-shrink-0 mt-0.5"
                    />

                    <span>
                      {message}
                    </span>

                  </div>
                )}

                {/* AMOUNT */}

                <div className="bg-gray-50 rounded-2xl p-5 mb-8">

                  <div className="flex justify-between">

                    <span className="text-gray-500">
                      Amount to pay
                    </span>

                    <span className="font-bold text-xl">
                      KSh{" "}
                      {total.toLocaleString()}
                    </span>

                  </div>

                </div>

                {/* PAY BUTTON */}

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 rounded-xl text-white font-bold text-lg transition ${loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                    }`}
                >
                  {loading
                    ? "Sending M-Pesa Request..."
                    : message
                      ? "M-Pesa Request Sent"
                      : `Pay KSh ${total.toLocaleString()} with M-Pesa`}
                </button>

              </form>

              {/* SECURITY MESSAGE */}

              <div className="text-center mt-6">

                <p className="text-sm text-gray-500">
                  After clicking Pay, check your phone for
                  the M-Pesa prompt.
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  Never share your M-Pesa PIN with anyone.
                </p>

              </div>

            </div>

          </div>

        </div>

      </main>

      <Footer />
    </>
  );
};

export default MpesaCheckout;