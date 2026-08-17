import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const categories = [
  {
    title: "Women's Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    link: "/women",
  },
  {
    title: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    link: "/men",
  },
  {
    title: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    link: "/products?category=Shoes",
  },
  {
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
    link: "/products?category=Accessories",
  },
];

const Categories = () => {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* CATEGORIES PAGE */}
      <section className="bg-white min-h-screen py-16">

        <div className="max-w-7xl mx-auto px-6">

          {/* PAGE TITLE */}
          <div className="text-center mb-14">
            <p className="text-pink-600 uppercase tracking-[4px] font-semibold mb-3">
              Explore Our Collection
            </p>

            <h1 className="text-5xl font-extrabold">
              Shop by Category
            </h1>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Discover fashion, footwear and accessories carefully selected
              for the Trendy InVogue community.
            </p>
          </div>

          {/* CATEGORY CARDS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {categories.map((category) => (
              <Link
                key={category.title}
                to={category.link}
                className="relative h-96 rounded-3xl overflow-hidden group shadow-xl block"
              >

                {/* IMAGE */}
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/45 group-hover:bg-black/60 transition duration-300"></div>

                {/* CARD CONTENT */}
                <div className="absolute inset-0 flex flex-col justify-end items-start p-8">

                  <h2 className="text-3xl text-white font-bold mb-5">
                    {category.title}
                  </h2>

                  <span className="bg-pink-600 hover:bg-pink-700 text-white px-7 py-3 rounded-full font-semibold transition duration-300">
                    Shop Now
                  </span>

                </div>

              </Link>
            ))}

          </div>

          {/* BACK HOME */}
          <div className="text-center mt-14">

            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-black hover:bg-pink-600 text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              ← Back Home
            </Link>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default Categories;