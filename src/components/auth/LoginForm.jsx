import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser, getProfile } from "../../services/auth";
import { AuthContext } from "../../context/AuthContext";

const LoginForm = () => {
  const navigate = useNavigate();

  const { setToken, setUser } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // HANDLE LOGIN
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // ========================================
      // LOGIN
      // ========================================

      const data = await loginUser(formData);

      console.log("LOGIN RESPONSE:", data);

      // ========================================
      // SAVE TOKENS
      // ========================================

      localStorage.setItem("access_token", data.access);
      localStorage.setItem("refresh_token", data.refresh);

      setToken(data.access);

      // ========================================
      // GET USER PROFILE
      // ========================================

      const profile = await getProfile(data.access);

      console.log("LOGGED IN USER PROFILE:", profile);

      // ========================================
      // SAVE USER
      // ========================================

      localStorage.setItem("user", JSON.stringify(profile));

      setUser(profile);

      // ========================================
      // ADMIN / CUSTOMER REDIRECT
      // ========================================

      if (profile.is_staff || profile.is_superuser) {
        console.log("ADMIN LOGIN - REDIRECTING TO ADMIN DASHBOARD");

        navigate("/admin");
      } else {
        console.log("CUSTOMER LOGIN - REDIRECTING TO HOME");

        navigate("/");
      }

    } catch (err) {
      console.error("LOGIN ERROR:", err);

      console.error(
        "BACKEND RESPONSE:",
        err.response?.data
      );

      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError("Login failed. Please check your username and password.");
      }

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      {/* ERROR */}

      {error && (
        <div className="rounded-lg bg-red-100 border border-red-200 p-3 text-red-700">
          {error}
        </div>
      )}

      {/* USERNAME */}

      <div>
        <label className="block mb-2 font-medium">
          Username
        </label>

        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Enter username"
          className="w-full rounded-xl border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          required
        />
      </div>

      {/* PASSWORD */}

      <div>
        <label className="block mb-2 font-medium">
          Password
        </label>

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="********"
          className="w-full rounded-xl border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          required
        />
      </div>

      {/* LOGIN BUTTON */}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl transition disabled:opacity-50"
      >
        {loading ? "Signing In..." : "Login"}
      </button>

      {/* REGISTER */}

      <p className="text-center text-gray-600">
        Don't have an account?

        <Link
          to="/register"
          className="ml-2 text-pink-600 font-semibold hover:underline"
        >
          Register
        </Link>
      </p>

    </form>
  );
};

export default LoginForm;