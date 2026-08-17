import { Link, useNavigate } from "react-router-dom";

const CategoryNavbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex flex-wrap items-center justify-between gap-4">

          {/* Back Button */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-gray-700 hover:text-pink-600 font-semibold transition"
          >
            ← Back
          </button>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-6">

            <Link
              to="/"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Home
            </Link>

            <Link
              to="/shop"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Shop
            </Link>

            <Link
              to="/categories"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Categories
            </Link>

            <Link
              to="/women"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Women
            </Link>

            <Link
              to="/men"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Men
            </Link>

            <Link
              to="/trending"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Trending
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-pink-600 font-semibold transition"
            >
              Contact
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default CategoryNavbar;