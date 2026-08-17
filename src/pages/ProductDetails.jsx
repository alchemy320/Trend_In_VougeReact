import { useState, useEffect, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  FiHeart,
  FiShoppingCart,
  FiArrowLeft,
  FiTruck,
  FiCreditCard,
  FiStar,
} from "react-icons/fi";

import api from "../services/api";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);
  const { token, user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);

  // Wishlist
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Quantity
  const [quantity, setQuantity] = useState(1);

  // Size
  const [selectedSize, setSelectedSize] = useState("M");

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  // Related products
  const [relatedProducts, setRelatedProducts] = useState([]);

  // =====================================================
  // FETCH PRODUCT
  // =====================================================

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(
        `/products/products/${id}/`
      );

      setProduct(response.data);
    } catch (error) {
      console.error(
        "Error fetching product:",
        error
      );
    }
  };

  // =====================================================
  // FETCH REVIEWS
  // =====================================================

  useEffect(() => {
    if (id) {
      fetchReviews();
    }
  }, [id]);

  const fetchReviews = async () => {
    try {
      const response = await api.get(
        `/products/products/${id}/reviews/`
      );

      setReviews(response.data);
    } catch (error) {
      console.error(
        "Error fetching reviews:",
        error
      );
    }
  };

  // =====================================================
  // FETCH RELATED PRODUCTS
  // =====================================================

  useEffect(() => {
    if (product) {
      fetchRelatedProducts();
    }
  }, [product]);

  const fetchRelatedProducts = async () => {
    try {
      const response = await api.get(
        "/products/products/"
      );

      const allProducts = response.data;

      const currentCategory =
        product.category_name ||
        product.category;

      const related = allProducts.filter(
        (item) => {
          const itemCategory =
            item.category_name ||
            item.category;

          return (
            item.id !== product.id &&
            itemCategory === currentCategory
          );
        }
      );

      setRelatedProducts(related);
    } catch (error) {
      console.error(
        "Error fetching related products:",
        error
      );
    }
  };

  // =====================================================
  // CHECK WISHLIST
  // =====================================================

  useEffect(() => {
    checkWishlist();
  }, [id]);

  const checkWishlist = () => {
    const wishlist =
      JSON.parse(
        localStorage.getItem("wishlist")
      ) || [];

    const exists = wishlist.find(
      (item) => item.id === Number(id)
    );

    setIsWishlisted(!!exists);
  };

  // =====================================================
  // WISHLIST
  // =====================================================

  const toggleWishlist = () => {
    if (!token) {
      alert(
        "Please login or create an account before using your wishlist."
      );

      navigate("/login");
      return;
    }

    if (!product) {
      return;
    }

    let wishlist =
      JSON.parse(
        localStorage.getItem("wishlist")
      ) || [];

    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (exists) {
      wishlist = wishlist.filter(
        (item) => item.id !== product.id
      );

      setIsWishlisted(false);

      alert("Removed from Wishlist");
    } else {
      wishlist.push(product);

      setIsWishlisted(true);

      alert("Added to Wishlist");
    }

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = () => {
    if (!token) {
      alert(
        "Please login or create an account before adding products to your cart."
      );

      navigate("/login");
      return;
    }

    if (!product) {
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        selectedSize,
      });
    }

    alert(
      `${quantity} ${product.name} added to cart!`
    );
  };

  // =====================================================
  // BUY NOW
  // =====================================================

  const handleBuyNow = () => {
    if (!token) {
      alert(
        "Please login or create an account before buying this product."
      );

      navigate("/login");
      return;
    }

    if (!product) {
      return;
    }

    navigate("/mpesa-checkout", {
      state: {
        product: product,
        quantity: quantity,
        selectedSize: selectedSize,
      },
    });
  };

  // =====================================================
  // SUBMIT REVIEW
  // =====================================================

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    setReviewError("");
    setReviewSuccess("");

    if (!token) {
      setReviewError(
        "Please login before writing a review."
      );

      return;
    }

    if (!reviewText.trim()) {
      setReviewError(
        "Please write a comment before submitting your review."
      );

      return;
    }

    if (rating < 1 || rating > 5) {
      setReviewError(
        "Please select a rating between 1 and 5 stars."
      );

      return;
    }

    setReviewLoading(true);

    try {
      await api.post(
        `/products/products/${id}/reviews/`,
        {
          rating: rating,
          comment: reviewText.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setReviewText("");
      setRating(5);

      setReviewSuccess(
        "Thank you! Your review has been added."
      );

      await fetchReviews();
    } catch (error) {
      console.error(
        "Error submitting review:",
        error
      );

      console.error(
        "Backend response:",
        error.response?.data
      );

      const backendError =
        error.response?.data;

      setReviewError(
        backendError?.detail ||
          backendError?.error ||
          backendError?.message ||
          "Unable to submit your review. Please try again."
      );
    } finally {
      setReviewLoading(false);
    }
  };

  // =====================================================
  // CALCULATE AVERAGE RATING
  // =====================================================

  const averageRating =
    reviews.length > 0
      ? reviews.reduce(
          (total, review) =>
            total + Number(review.rating || 0),
          0
        ) / reviews.length
      : 0;

  // =====================================================
  // LOADING
  // =====================================================

  if (!product) {
    return (
      <>
        <Navbar />

        <section className="min-h-screen bg-gray-100 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold">
              Loading Product...
            </h2>

            <p className="text-gray-500 mt-3">
              Please wait while we load the product.
            </p>
          </div>
        </section>

        <Footer />
      </>
    );
  }

  // =====================================================
  // PRODUCT PAGE
  // =====================================================

  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-12">

        <div className="max-w-7xl mx-auto px-6">

          {/* BACK */}

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold mb-8"
          >
            <FiArrowLeft />
            Back to Home
          </Link>

          {/* ================================================= */}
          {/* PRODUCT CARD */}
          {/* ================================================= */}

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

            <div className="grid lg:grid-cols-2">

              {/* PRODUCT IMAGE */}

              <div className="bg-gray-200">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover min-h-[700px]"
                />

              </div>

              {/* PRODUCT INFORMATION */}

              <div className="p-10">

                {/* COLLECTION */}

                <span className="inline-block bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-semibold">
                  Premium Collection
                </span>

                {/* PRODUCT NAME */}

                <h1 className="text-5xl font-bold mt-6">
                  {product.name}
                </h1>

                {/* REAL RATING */}

                <div className="flex items-center gap-3 mt-5">

                  <div className="flex">

                    {[1, 2, 3, 4, 5].map(
                      (star) => (
                        <FiStar
                          key={star}
                          size={20}
                          className={
                            star <=
                            Math.round(
                              averageRating
                            )
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-300"
                          }
                        />
                      )
                    )}

                  </div>

                  <span className="text-gray-500">

                    {reviews.length > 0
                      ? `${averageRating.toFixed(
                          1
                        )} (${reviews.length} Reviews)`
                      : "No reviews yet"}

                  </span>

                </div>

                {/* PRICE */}

                <h2 className="text-4xl font-bold text-pink-600 mt-8">

                  KSh{" "}
                  {Number(
                    product.price
                  ).toLocaleString()}

                </h2>

                {/* DESCRIPTION */}

                <div className="mt-8">

                  <h3 className="font-semibold text-xl">
                    Description
                  </h3>

                  <p className="text-gray-600 leading-8 mt-3">
                    {product.description}
                  </p>

                </div>

                {/* CATEGORY */}

                <div className="mt-8 flex items-center gap-3">

                  <span className="font-semibold">
                    Category:
                  </span>

                  <span className="text-pink-600 font-medium">
                    {product.category_name ||
                      product.category}
                  </span>

                </div>

                {/* ================================================= */}
                {/* QUANTITY */}
                {/* ================================================= */}

                <div className="mt-10">

                  <h3 className="font-semibold text-lg mb-4">
                    Quantity
                  </h3>

                  <div className="flex items-center w-fit border rounded-2xl overflow-hidden shadow-sm">

                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(
                          Math.max(
                            1,
                            quantity - 1
                          )
                        )
                      }
                      className="px-5 py-3 text-xl hover:bg-gray-100 transition"
                    >
                      -
                    </button>

                    <span className="px-8 font-bold text-lg">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(
                          quantity + 1
                        )
                      }
                      className="px-5 py-3 text-xl hover:bg-gray-100 transition"
                    >
                      +
                    </button>

                  </div>

                </div>

                {/* ================================================= */}
                {/* SIZE */}
                {/* ================================================= */}

                <div className="mt-10">

                  <h3 className="font-semibold text-lg mb-4">
                    Select Size
                  </h3>

                  <div className="flex gap-4 flex-wrap">

                    {[
                      "S",
                      "M",
                      "L",
                      "XL",
                    ].map((size) => (

                      <button
                        type="button"
                        key={size}
                        onClick={() =>
                          setSelectedSize(size)
                        }
                        className={`w-14 h-14 rounded-xl border-2 font-semibold transition ${
                          selectedSize === size
                            ? "bg-black text-white border-black"
                            : "border-gray-300 hover:border-pink-600 hover:text-pink-600"
                        }`}
                      >
                        {size}
                      </button>

                    ))}

                  </div>

                  <p className="mt-3 text-gray-600">
                    Selected Size:

                    <span className="font-bold text-pink-600 ml-2">
                      {selectedSize}
                    </span>
                  </p>

                </div>

                {/* ================================================= */}
                {/* ACTIONS */}
                {/* ================================================= */}

                <div className="mt-12 space-y-5">

                  {/* ADD TO CART */}

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="group w-full bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-700 hover:to-pink-600 text-white font-semibold py-4 rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-center gap-3 hover:-translate-y-1 active:scale-95"
                  >

                    <FiShoppingCart
                      size={22}
                    />

                    Add {quantity} To Cart

                  </button>

                  {/* BUY + WISHLIST */}

                  <div className="grid grid-cols-2 gap-4">

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="group bg-black hover:bg-gray-900 text-white font-semibold py-4 rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 active:scale-95"
                    >

                      <FiCreditCard
                        size={20}
                      />

                      Buy Now

                    </button>

                    <button
                      type="button"
                      onClick={toggleWishlist}
                      className={`group py-4 rounded-2xl border-2 font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 active:scale-95 ${
                        isWishlisted
                          ? "bg-pink-600 text-white border-pink-600 shadow-lg"
                          : "bg-white border-gray-300 text-gray-700 hover:border-pink-600 hover:text-pink-600 hover:bg-pink-50"
                      }`}
                    >

                      <FiHeart
                        size={20}
                        className={
                          isWishlisted
                            ? "fill-white"
                            : ""
                        }
                      />

                      {isWishlisted
                        ? "Saved"
                        : "Wishlist"}

                    </button>

                  </div>

                </div>

                {/* SHIPPING */}

                <div className="mt-12 border-t pt-8">

                  <div className="flex items-center gap-4">

                    <FiTruck
                      className="text-pink-600"
                      size={32}
                    />

                    <div>

                      <h4 className="font-semibold text-lg">
                        Free Delivery
                      </h4>

                      <p className="text-gray-500">
                        Free delivery within
                        Nairobi on selected
                        orders.
                      </p>

                    </div>

                  </div>

                </div>

                {/* SECURE CHECKOUT */}

                <div className="mt-8 bg-gray-100 rounded-2xl p-6">

                  <div className="flex items-center gap-3">

                    <FiCreditCard
                      className="text-pink-600"
                      size={24}
                    />

                    <h4 className="font-semibold text-lg">
                      Secure Checkout
                    </h4>

                  </div>

                  <p className="text-gray-600 mt-2">
                    Your payment is protected
                    with secure transactions.
                    You will be asked to confirm
                    your payment using your
                    M-Pesa PIN.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* REVIEWS */}
          {/* ================================================= */}

          <section className="mt-14">

            <div className="bg-white rounded-3xl shadow-xl p-8">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">

                <div>

                  <p className="text-pink-600 font-semibold uppercase tracking-wider">
                    Customer Feedback
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    Customer Reviews
                  </h2>

                  <p className="text-gray-500 mt-2">
                    See what other customers think about this product.
                  </p>

                </div>

                <div className="text-center bg-gray-50 rounded-2xl px-8 py-5">

                  <div className="text-4xl font-bold">
                    {reviews.length > 0
                      ? averageRating.toFixed(1)
                      : "—"}
                  </div>

                  <div className="flex justify-center mt-2">

                    {[1, 2, 3, 4, 5].map(
                      (star) => (

                        <FiStar
                          key={star}
                          size={18}
                          className={
                            star <=
                            Math.round(
                              averageRating
                            )
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-gray-300"
                          }
                        />

                      )
                    )}

                  </div>

                  <p className="text-sm text-gray-500 mt-1">
                    {reviews.length}{" "}
                    {reviews.length === 1
                      ? "review"
                      : "reviews"}
                  </p>

                </div>

              </div>

              {/* WRITE REVIEW */}

              <div className="border-t pt-8">

                <h3 className="text-2xl font-bold mb-5">
                  Write a Review
                </h3>

                {!token ? (

                  <div className="bg-gray-50 rounded-2xl p-6">

                    <p className="text-gray-600">
                      Please login to write a review.
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/login")
                      }
                      className="mt-4 bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl font-semibold"
                    >
                      Login to Review
                    </button>

                  </div>

                ) : (

                  <form
                    onSubmit={
                      handleSubmitReview
                    }
                    className="space-y-5"
                  >

                    {/* STAR SELECTOR */}

                    <div>

                      <label className="block font-semibold mb-3">
                        Your Rating
                      </label>

                      <div className="flex gap-2">

                        {[1, 2, 3, 4, 5].map(
                          (star) => (

                            <button
                              key={star}
                              type="button"
                              onClick={() =>
                                setRating(star)
                              }
                              className="transition hover:scale-110"
                              title={`${star} star${
                                star > 1
                                  ? "s"
                                  : ""
                              }`}
                            >

                              <FiStar
                                size={30}
                                className={
                                  star <= rating
                                    ? "text-yellow-500 fill-yellow-500"
                                    : "text-gray-300"
                                }
                              />

                            </button>

                          )
                        )}

                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {rating} out of 5 stars
                      </p>

                    </div>

                    {/* COMMENT */}

                    <div>

                      <label className="block font-semibold mb-3">
                        Your Review
                      </label>

                      <textarea
                        value={reviewText}
                        onChange={(e) =>
                          setReviewText(
                            e.target.value
                          )
                        }
                        rows="5"
                        placeholder="Tell other customers what you think about this product..."
                        className="w-full border border-gray-300 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                      />

                    </div>

                    {reviewError && (

                      <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4">
                        {reviewError}
                      </div>

                    )}

                    {reviewSuccess && (

                      <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
                        {reviewSuccess}
                      </div>

                    )}

                    <button
                      type="submit"
                      disabled={reviewLoading}
                      className={`px-8 py-4 rounded-xl text-white font-semibold ${
                        reviewLoading
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-pink-600 hover:bg-pink-700"
                      }`}
                    >
                      {reviewLoading
                        ? "Submitting Review..."
                        : "Submit Review"}
                    </button>

                  </form>

                )}

              </div>

              {/* EXISTING REVIEWS */}

              <div className="border-t mt-10 pt-10">

                <h3 className="text-2xl font-bold mb-6">
                  What Customers Are Saying
                </h3>

                {reviews.length === 0 ? (

                  <div className="bg-gray-50 rounded-2xl p-8 text-center">

                    <FiStar
                      size={40}
                      className="mx-auto text-gray-300"
                    />

                    <p className="text-gray-500 mt-3">
                      No reviews yet. Be the first to review this product!
                    </p>

                  </div>

                ) : (

                  <div className="space-y-5">

                    {reviews.map((review) => (

                      <div
                        key={review.id}
                        className="border border-gray-200 rounded-2xl p-6"
                      >

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                          <div>

                            <h4 className="font-bold text-lg">
                              {review.username ||
                                review.user_username ||
                                review.user?.username ||
                                "Customer"}
                            </h4>

                            <div className="flex mt-2">

                              {[1, 2, 3, 4, 5].map(
                                (star) => (

                                  <FiStar
                                    key={star}
                                    size={18}
                                    className={
                                      star <=
                                      Number(
                                        review.rating
                                      )
                                        ? "text-yellow-500 fill-yellow-500"
                                        : "text-gray-300"
                                    }
                                  />

                                )
                              )}

                            </div>

                          </div>

                          {review.created_at && (

                            <span className="text-sm text-gray-400">
                              {new Date(
                                review.created_at
                              ).toLocaleDateString()}
                            </span>

                          )}

                        </div>

                        <p className="text-gray-600 mt-4 leading-7">
                          {review.comment}
                        </p>

                      </div>

                    ))}

                  </div>

                )}

              </div>

            </div>

          </section>

          {/* ================================================= */}
          {/* RELATED PRODUCTS */}
          {/* ================================================= */}

          {relatedProducts.length > 0 && (

            <section className="mt-14">

              <div className="mb-8">

                <p className="text-pink-600 font-semibold uppercase tracking-wider">
                  You May Also Like
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  Related Products
                </h2>

                <p className="text-gray-500 mt-2">
                  More products from the same category.
                </p>

              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {relatedProducts
                  .slice(0, 4)
                  .map((related) => (

                    <div
                      key={related.id}
                      className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition"
                    >

                      <Link
                        to={`/product/${related.id}`}
                      >

                        <img
                          src={related.image}
                          alt={related.name}
                          className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                        />

                      </Link>

                      <div className="p-5">

                        <p className="text-sm text-pink-600 font-semibold">
                          {related.category_name ||
                            related.category}
                        </p>

                        <Link
                          to={`/product/${related.id}`}
                        >

                          <h3 className="text-xl font-bold mt-2 hover:text-pink-600 transition">
                            {related.name}
                          </h3>

                        </Link>

                        <p className="text-pink-600 font-bold text-xl mt-3">
                          KSh{" "}
                          {Number(
                            related.price
                          ).toLocaleString()}
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/product/${related.id}`
                            )
                          }
                          className="w-full mt-4 bg-black hover:bg-gray-800 text-white py-3 rounded-xl font-semibold"
                        >
                          View Product
                        </button>

                      </div>

                    </div>

                  ))}

              </div>

            </section>

          )}

        </div>

      </section>

      <Footer />
    </>
  );
};

export default ProductDetails;