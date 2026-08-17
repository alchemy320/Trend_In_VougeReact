import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/auth";

const RegisterForm = () => {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        phone_number: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            await registerUser(formData);

            setSuccess("Account created successfully!");

            // Clear the form
            setFormData({
                username: "",
                email: "",
                phone_number: "",
                password: "",
            });

            // Redirect after a short delay
            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            console.log("FULL ERROR:", err);
            console.log("RESPONSE:", err.response);
            console.log("DATA:", err.response?.data);

            if (err.response?.data) {
                const data = err.response.data;

                if (data.username) {
                    setError(data.username[0]);
                } else if (data.email) {
                    setError(data.email[0]);
                } else if (data.phone_number) {
                    setError(data.phone_number[0]);
                } else if (data.password) {
                    setError(data.password[0]);
                } else if (data.detail) {
                    setError(data.detail);
                } else {
                    setError("Registration failed.");
                }
            } else {
                setError("Unable to connect to the server.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {error && (
                <div className="rounded-lg bg-red-100 p-3 text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg bg-green-100 p-3 text-green-700">
                    {success}
                </div>
            )}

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
                    className="w-full rounded-xl border p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                />
            </div>

            <div>
                <label className="block mb-2 font-medium">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="w-full rounded-xl border p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                />
            </div>

            <div>
                <label className="block mb-2 font-medium">
                    Phone Number
                </label>

                <input
                    type="text"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    placeholder="0712345678"
                    className="w-full rounded-xl border p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                />
            </div>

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
                    className="w-full rounded-xl border p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl transition disabled:opacity-50"
            >
                {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p className="text-center text-gray-600">
                Already have an account?
                <Link
                    to="/login"
                    className="ml-2 text-pink-600 font-semibold hover:underline"
                >
                    Login
                </Link>
            </p>

        </form>
    );
};

export default RegisterForm;