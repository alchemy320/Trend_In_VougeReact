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
  FiX,
  FiSave,
} from "react-icons/fi";

import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Profile = () => {
  const { token, user, setUser } = useContext(AuthContext);

  const [profile, setProfile] = useState(user || null);
  const [loading, setLoading] = useState(true);

  // ==================================================
  // MODALS
  // ==================================================

  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  // ==================================================
  // EDIT PROFILE FORM
  // ==================================================

  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
    phone_number: "",
  });

  const [editLoading, setEditLoading] = useState(false);
  const [editMessage, setEditMessage] = useState("");
  const [editError, setEditError] = useState("");

  // ==================================================
  // PASSWORD FORM
  // ==================================================

  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // ==================================================
  // FETCH USER PROFILE
  // ==================================================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/profile/");

        setProfile(response.data);

        // Populate edit form
        setEditForm({
          username: response.data.username || "",
          email: response.data.email || "",
          phone_number: response.data.phone_number || "",
        });

        // Update AuthContext
        if (setUser) {
          setUser(response.data);
        }

        // Update localStorage
        localStorage.setItem(
          "user",
          JSON.stringify(response.data)
        );
      } catch (error) {
        console.error("Error loading profile:", error);
        console.error(
          "Backend response:",
          error.response?.data
        );

        // Fall back to AuthContext user
        if (user) {
          setProfile(user);

          setEditForm({
            username: user.username || "",
            email: user.email || "",
            phone_number: user.phone_number || "",
          });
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
  }, [token]);

  // ==================================================
  // OPEN EDIT PROFILE MODAL
  // ==================================================

  const openEditProfile = () => {
    setEditMessage("");
    setEditError("");

    setEditForm({
      username: profile?.username || "",
      email: profile?.email || "",
      phone_number: profile?.phone_number || "",
    });

    setShowEditModal(true);
  };

  // ==================================================
  // HANDLE EDIT FORM CHANGE
  // ==================================================

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==================================================
  // SAVE PROFILE
  // ==================================================

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setEditLoading(true);
    setEditMessage("");
    setEditError("");

    try {
      const response = await api.patch(
        "/auth/profile/",
        editForm
      );

      const updatedUser = response.data;

      // Update profile state
      setProfile(updatedUser);

      // Update AuthContext
      if (setUser) {
        setUser(updatedUser);
      }

      // Update localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      // Update form
      setEditForm({
        username: updatedUser.username || "",
        email: updatedUser.email || "",
        phone_number: updatedUser.phone_number || "",
      });

      setEditMessage(
        "Your profile has been updated successfully."
      );

      setTimeout(() => {
        setShowEditModal(false);
        setEditMessage("");
      }, 1200);
    } catch (error) {
      console.error(
        "Error updating profile:",
        error
      );

      console.error(
        "Backend response:",
        error.response?.data
      );

      const backendError = error.response?.data;

      if (backendError?.username) {
        setEditError(
          Array.isArray(backendError.username)
            ? backendError.username[0]
            : backendError.username
        );
      } else if (backendError?.email) {
        setEditError(
          Array.isArray(backendError.email)
            ? backendError.email[0]
            : backendError.email
        );
      } else if (backendError?.phone_number) {
        setEditError(
          Array.isArray(
            backendError.phone_number
          )
            ? backendError.phone_number[0]
            : backendError.phone_number
        );
      } else if (backendError?.detail) {
        setEditError(backendError.detail);
      } else {
        setEditError(
          "Unable to update your profile. Please try again."
        );
      }
    } finally {
      setEditLoading(false);
    }
  };

  // ==================================================
  // OPEN PASSWORD MODAL
  // ==================================================

  const openPasswordModal = () => {
    setPasswordMessage("");
    setPasswordError("");

    setPasswordForm({
      current_password: "",
      new_password: "",
      confirm_password: "",
    });

    setShowPasswordModal(true);
  };

  // ==================================================
  // HANDLE PASSWORD FORM CHANGE
  // ==================================================

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==================================================
  // CHANGE PASSWORD
  // ==================================================

  const handleChangePassword = async (e) => {
    e.preventDefault();

    setPasswordLoading(true);
    setPasswordError("");
    setPasswordMessage("");

    const {
      current_password,
      new_password,
      confirm_password,
    } = passwordForm;

    // Frontend validation
    if (
      !current_password ||
      !new_password ||
      !confirm_password
    ) {
      setPasswordError(
        "Please fill in all password fields."
      );
      setPasswordLoading(false);
      return;
    }

    if (new_password.length < 8) {
      setPasswordError(
        "Password must contain at least 8 characters."
      );
      setPasswordLoading(false);
      return;
    }

    if (new_password !== confirm_password) {
      setPasswordError(
        "The new passwords do not match."
      );
      setPasswordLoading(false);
      return;
    }

    try {
      const response = await api.post(
        "/auth/change-password/",
        {
          current_password,
          new_password,
          confirm_password,
        }
      );

      console.log(
        "Password change response:",
        response.data
      );

      setPasswordMessage(
        "Password changed successfully!"
      );

      // Clear fields
      setPasswordForm({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });

      // Close modal after success
      setTimeout(() => {
        setShowPasswordModal(false);
        setPasswordMessage("");
      }, 1500);
    } catch (error) {
      console.error(
        "Error changing password:",
        error
      );

      console.error(
        "Backend response:",
        error.response?.data
      );

      const backendError =
        error.response?.data;

      if (backendError?.current_password) {
        setPasswordError(
          Array.isArray(
            backendError.current_password
          )
            ? backendError.current_password[0]
            : backendError.current_password
        );
      } else if (backendError?.new_password) {
        setPasswordError(
          Array.isArray(
            backendError.new_password
          )
            ? backendError.new_password[0]
            : backendError.new_password
        );
      } else if (
        backendError?.confirm_password
      ) {
        setPasswordError(
          Array.isArray(
            backendError.confirm_password
          )
            ? backendError.confirm_password[0]
            : backendError.confirm_password
        );
      } else if (
        backendError?.non_field_errors
      ) {
        setPasswordError(
          Array.isArray(
            backendError.non_field_errors
          )
            ? backendError.non_field_errors[0]
            : backendError.non_field_errors
        );
      } else if (backendError?.detail) {
        setPasswordError(
          backendError.detail
        );
      } else {
        setPasswordError(
          "Unable to change your password. Please try again."
        );
      }
    } finally {
      setPasswordLoading(false);
    }
  };

  // ==================================================
  // LOADING
  // ==================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="min-h-[70vh] flex items-center justify-center px-6">
          <div className="text-center">

            <div className="w-14 h-14 border-4 border-pink-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

            <h2 className="text-2xl font-bold mt-6">
              Loading your profile...
            </h2>

            <p className="text-gray-500 mt-2">
              Please wait while we load your account.
            </p>

          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // ==================================================
  // NOT LOGGED IN
  // ==================================================

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="min-h-[70vh] flex items-center justify-center px-6 py-16">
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
        </main>

        <Footer />
      </div>
    );
  }

  // ==================================================
  // USER INFORMATION
  // ==================================================

  const username =
    profile?.username || "Customer";

  const email =
    profile?.email ||
    "No email available";

  const phone =
    profile?.phone_number ||
    "No phone number added";

  const initial =
    username.charAt(0).toUpperCase();

  // ==================================================
  // PROFILE PAGE
  // ==================================================

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ==================================================
          NAVBAR
      ================================================== */}

      <Navbar />

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <main className="py-10 md:py-14">

        <div className="max-w-7xl mx-auto px-6">

          {/* ==================================================
              PAGE HEADER
          ================================================== */}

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

          {/* ==================================================
              PROFILE HERO
          ================================================== */}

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
                  onClick={openEditProfile}
                  className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-pink-600 hover:text-white px-6 py-3 rounded-xl font-semibold transition cursor-pointer"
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

          {/* ==================================================
              ACCOUNT SUMMARY
          ================================================== */}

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

                <FiArrowRight className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />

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

                <FiArrowRight className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />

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

                <FiArrowRight className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />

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

                <FiArrowRight className="text-gray-400 group-hover:text-pink-600 group-hover:translate-x-1 transition" />

              </div>

              <h3 className="text-xl font-bold mt-5">
                Continue Shopping
              </h3>

              <p className="text-gray-500 mt-2">
                Discover the latest fashion arrivals.
              </p>

            </Link>

          </div>

          {/* ==================================================
              ACCOUNT SETTINGS
          ================================================== */}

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
                onClick={openEditProfile}
                className="flex items-center justify-between border border-gray-200 hover:border-pink-600 rounded-2xl p-5 text-left transition group cursor-pointer"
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
                onClick={openPasswordModal}
                className="flex items-center justify-between border border-gray-200 hover:border-pink-600 rounded-2xl p-5 text-left transition group cursor-pointer"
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

          {/* ==================================================
              SHOPPING CTA
          ================================================== */}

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

      {/* ==================================================
          EDIT PROFILE MODAL
      ================================================== */}

      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">

          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

            {/* HEADER */}

            <div className="flex items-center justify-between p-6 border-b">

              <div>

                <h2 className="text-2xl font-bold">
                  Edit Profile
                </h2>

                <p className="text-gray-500 mt-1">
                  Update your personal information.
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  setShowEditModal(false);
                  setEditError("");
                  setEditMessage("");
                }}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                <FiX size={22} />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSaveProfile}
              className="p-6 space-y-5"
            >

              {/* USERNAME */}

              <div>

                <label className="block font-semibold mb-2">
                  Username
                </label>

                <div className="relative">

                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="username"
                    value={editForm.username}
                    onChange={handleEditChange}
                    required
                    className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <label className="block font-semibold mb-2">
                  Email
                </label>

                <div className="relative">

                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleEditChange}
                    required
                    className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />

                </div>

              </div>

              {/* PHONE */}

              <div>

                <label className="block font-semibold mb-2">
                  Phone Number
                </label>

                <div className="relative">

                  <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    name="phone_number"
                    value={editForm.phone_number}
                    onChange={handleEditChange}
                    className="w-full border border-gray-300 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />

                </div>

              </div>

              {/* ERROR */}

              {editError && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4">
                  {editError}
                </div>
              )}

              {/* SUCCESS */}

              {editMessage && (
                <div className="bg-green-50 border border-green-200 text-green-600 rounded-xl p-4">
                  {editMessage}
                </div>
              )}

              {/* BUTTONS */}

              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditError("");
                    setEditMessage("");
                  }}
                  className="flex-1 border border-gray-300 hover:bg-gray-100 py-3 rounded-xl font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={editLoading}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
                >

                  <FiSave />

                  {editLoading
                    ? "Saving..."
                    : "Save Changes"}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ==================================================
          PASSWORD MODAL
      ================================================== */}

      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">

          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">

            {/* HEADER */}

            <div className="flex items-center justify-between p-6 border-b">

              <div>

                <h2 className="text-2xl font-bold">
                  Password & Security
                </h2>

                <p className="text-gray-500 mt-1">
                  Change your account password.
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  setShowPasswordModal(false);
                  setPasswordError("");
                  setPasswordMessage("");
                }}
                className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                <FiX size={22} />
              </button>

            </div>

            {/* PASSWORD FORM */}

            <form
              onSubmit={handleChangePassword}
              className="p-6 space-y-5"
            >

              {/* CURRENT PASSWORD */}

              <div>

                <label className="block font-semibold mb-2">
                  Current Password
                </label>

                <input
                  type="password"
                  name="current_password"
                  value={
                    passwordForm.current_password
                  }
                  onChange={handlePasswordChange}
                  required
                  className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter your current password"
                />

              </div>

              {/* NEW PASSWORD */}

              <div>

                <label className="block font-semibold mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  name="new_password"
                  value={
                    passwordForm.new_password
                  }
                  onChange={handlePasswordChange}
                  required
                  minLength={8}
                  className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Enter your new password"
                />

                <p className="text-gray-500 text-sm mt-2">
                  Password must contain at least 8 characters.
                </p>

              </div>

              {/* CONFIRM PASSWORD */}

              <div>

                <label className="block font-semibold mb-2">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  name="confirm_password"
                  value={
                    passwordForm.confirm_password
                  }
                  onChange={handlePasswordChange}
                  required
                  minLength={8}
                  className="w-full border border-gray-300 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Confirm your new password"
                />

              </div>

              {/* ERROR */}

              {passwordError && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4">
                  {passwordError}
                </div>
              )}

              {/* SUCCESS */}

              {passwordMessage && (
                <div className="bg-green-50 border border-green-200 text-green-600 rounded-xl p-4">
                  {passwordMessage}
                </div>
              )}

              {/* BUTTONS */}

              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordModal(false);
                    setPasswordError("");
                    setPasswordMessage("");
                  }}
                  className="flex-1 border border-gray-300 hover:bg-gray-100 py-3 rounded-xl font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="flex-1 bg-black hover:bg-gray-900 disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 cursor-pointer"
                >

                  <FiLock />

                  {passwordLoading
                    ? "Changing..."
                    : "Change Password"}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ==================================================
          FOOTER
      ================================================== */}

      <Footer />

    </div>
  );
};

export default Profile;