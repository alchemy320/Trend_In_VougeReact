import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiHeart,
  FiShoppingBag,
  FiStar,
  FiLock,
  FiEdit3,
  FiArrowRight,
  FiPackage,
} from "react-icons/fi";

import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Profile = () => {
  const { token, user } = useContext(AuthContext);

  const [profile, setProfile] = useState(user || null);
  const [loading, setLoading] = useState(true);

  // ================================
  // FETCH USER PROFILE
  // ================================
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/profile/");

        setProfile(response.data);
      } catch (error) {
        console.error("Error loading profile:", error);

        // Fall back to AuthContext user
        if (user) {
          setProfile(user);
        }
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token, user]);

  // ================================
  // LOADING
  // ================================
  if (loading) {
    return (
      <>
        <Navbar />

        <section className="min-h-screen bg-gray-100 flex items-center justify-center">
          <div className="text-center">
            <div className="w-14 h-14 border-4 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h2 className="text-2xl font-bold mt-6">
              Loading your profile...
            </h2>

            <p className="text-gray-500 mt-2">
              Please wait while we load your account.
            </p>
          </div>
        </section>

        <Footer />
      </>
    );
  }

  // ================================
  // NOT LOGGED IN
  // ================================
  if (!token) {
    return (
      <>
        <Navbar />

        <section className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
            <div className="w-20 h-20 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto">
              <FiUser size={38} />
            </div>

            <h1 className="text-3xl font-bold mt-6">
              Please Login
            </h1>

            <p className="text-gray-500 mt-3">
              Login to view and manage your Trendy InVogue account.
            </p>

            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 mt-7 bg-pink-600 hover:bg-pink-700 text-white font-semibold px-8 py-4 rounded-xl transition"
            >
              Login to Account
              <FiArrowRight />
            </Link>
          </div>
        </section>

        <Footer />
      </>
    );
  }

  // ================================
  // USER INFORMATION
  // ================================
  const username = profile?.username || "Customer";
  const email = profile?.email || "No email available";
  const phone = profile?.phone_number || "No phone number added";

  // Get first letter for avatar
  const initial = username.charAt(0).toUpperCase();

  // ================================
  // PROFILE PAGE
  // ================================
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6">

          {/* ================================ */}
          {/* PAGE HEADER */}
          {/* ================================ */}

          <div className="mb-10">
            <p className="text-pink-600 font-semibold uppercase tracking-wider">
              My Account
            </p>

            <h1 className="text-4xl md:text-5xl font-bold mt-2">
              Welcome back, {username} 👋
            </h1>

            <p className="text-gray-500 mt-3 text-lg">
              Manage your Trendy InVogue account, orders and preferences.
            </p>
          </div>

          {/* ================================ */}
          {/* PROFILE HERO */}
          {/* ================================ */}

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">

            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-black px-8 py-10">

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

                {/* USER */}
                <div className="flex items-center gap-5">

                  {/* AVATAR */}
                  <div className="w-24 h-24 rounded-full bg-pink-600 text-white flex items-center justify-center text-4xl font-bold shadow-lg">
                    {initial}
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      Welcome to
                    </p>

                    <h2 className="text-3xl font-bold text-white">
                      {username}
                    </h2>

                    <p className="text-gray-300 mt-1">
                      Trendy InVogue Customer
                    </p>
                  </div>

                </div>

                {/* EDIT PROFILE */}
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-pink-600 hover:text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                  <FiEdit3 />

                  Edit Profile
                </button>

              </div>

            </div>

            {/* ACCOUNT INFORMATION */}

            <div className="p-8">

              <h3 className="text-2xl font-bold mb-6">
                Personal Information
              </h3>

              <div className="grid md:grid-cols-3 gap-6">

                {/* USERNAME */}

                <div className="border border-gray-200 rounded-2xl p-5">

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                      <FiUser />
                    </div>

                    <span className="text-gray-500 text-sm">
                      Username
                    </span>
                  </div>

                  <p className="font-semibold text-lg">
                    {username}
                  </p>

                </div>

                {/* EMAIL */}

                <div className="border border-gray-200 rounded-2xl p-5">

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                      <FiMail />
                    </div>

                    <span className="text-gray-500 text-sm">
                      Email
                    </span>
                  </div>

                  <p className="font-semibold text-lg break-all">
                    {email}
                  </p>

                </div>

                {/* PHONE */}

                <div className="border border-gray-200 rounded-2xl p-5">

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                      <FiPhone />
                    </div>

                    <span className="text-gray-500 text-sm">
                      Phone Number
                    </span>
                  </div>

                  <p className="font-semibold text-lg">
                    {phone}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ================================ */}
          {/* ACCOUNT SUMMARY */}
          {/* ================================ */}

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

            {/* ORDERS */}

            <Link
              to="/orders"
              className="bg-white rounded-3xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-xl transition group"
            >

              <div className="flex items-center justify-between">

                <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                  <FiPackage size={26} />
                </div>

                <FiArrowRight
                  className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition"
                />

              </div>

              <h3 className="text-xl font-bold mt-5">
                My Orders
              </h3>

              <p className="text-gray-500 mt-2">
                View your orders and delivery status.
              </p>

            </Link>

            {/* WISHLIST */}

            <Link
              to="/wishlist"
              className="bg-white rounded-3xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-xl transition group"
            >

              <div className="flex items-center justify-between">

                <div className="w-14 h-14 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center">
                  <FiHeart size={26} />
                </div>

                <FiArrowRight
                  className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition"
                />

              </div>

              <h3 className="text-xl font-bold mt-5">
                Wishlist
              </h3>

              <p className="text-gray-500 mt-2">
                View products you saved for later.
              </p>

            </Link>

            {/* REVIEWS */}

            <Link
              to="/reviews"
              className="bg-white rounded-3xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-xl transition group"
            >

              <div className="flex items-center justify-between">

                <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
                  <FiStar size={26} />
                </div>

                <FiArrowRight
                  className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition"
                />

              </div>

              <h3 className="text-xl font-bold mt-5">
                My Reviews
              </h3>

              <p className="text-gray-500 mt-2">
                See the reviews you have written.
              </p>

            </Link>

            {/* SHOP */}

            <Link
              to="/products"
              className="bg-white rounded-3xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-xl transition group"
            >

              <div className="flex items-center justify-between">

                <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center">
                  <FiShoppingBag size={26} />
                </div>

                <FiArrowRight
                  className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition"
                />

              </div>

              <h3 className="text-xl font-bold mt-5">
                Continue Shopping
              </h3>

              <p className="text-gray-500 mt-2">
                Discover the latest fashion arrivals.
              </p>

            </Link>

          </div>

          {/* ================================ */}
          {/* ACCOUNT SETTINGS */}
          {/* ================================ */}

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <h2 className="text-2xl font-bold">
              Account Settings
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Manage your account preferences.
            </p>

            <div className="grid md:grid-cols-2 gap-4">

              {/* EDIT PROFILE */}

              <button
                type="button"
                className="flex items-center justify-between border border-gray-200 hover:border-pink-600 rounded-2xl p-5 text-left transition group"
              >

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
                    <FiEdit3 size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Edit Profile
                    </h3>

                    <p className="text-gray-500 text-sm">
                      Update your personal information.
                    </p>
                  </div>

                </div>

                <FiArrowRight className="text-gray-400 group-hover:text-pink-600" />

              </button>

              {/* PASSWORD */}

              <button
                type="button"
                className="flex items-center justify-between border border-gray-200 hover:border-pink-600 rounded-2xl p-5 text-left transition group"
              >

                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center">
                    <FiLock size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Password & Security
                    </h3>

                    <p className="text-gray-500 text-sm">
                      Manage your password and security.
                    </p>
                  </div>

                </div>

                <FiArrowRight className="text-gray-400 group-hover:text-pink-600" />

              </button>

            </div>

          </div>

          {/* ================================ */}
          {/* SHOPPING CTA */}
          {/* ================================ */}

          <div className="mt-8 bg-gradient-to-r from-pink-600 to-pink-500 rounded-3xl p-8 md:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">

            <div>

              <p className="uppercase tracking-wider text-pink-100 font-semibold text-sm">
                Trendy InVogue
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Ready to discover something new?
              </h2>

              <p className="text-pink-100 mt-2">
                Explore our latest fashion collections.
              </p>

            </div>

            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-white text-pink-600 hover:bg-gray-100 px-7 py-4 rounded-xl font-bold transition"
            >
              Shop Now
              <FiArrowRight />
            </Link>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
};

export default Profile;