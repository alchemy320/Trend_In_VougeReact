import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import api from "../services/api";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let data = [...products];

    // Search
    if (search) {
      data = data.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category
    if (category !== "All") {
      data = data.filter(
        (product) =>
          product.category_name &&
          product.category_name.toLowerCase() === category.toLowerCase()
      );
    }

    // Sort
    if (sort === "low") {
      data.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "high") {
      data.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sort === "new") {
      data.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
    }

    if (sort === "az") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "za") {
      data.sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredProducts(data);
  }, [products, search, category, sort]);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products/products/");

      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <h2 className="text-3xl font-bold">Loading Products...</h2>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 py-12">

        <div className="max-w-7xl mx-auto px-6">

          {/* Hero Banner */}

          <div
            className="rounded-3xl h-72 flex items-center justify-center mb-12 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1600')",
            }}
          >
            <div className="bg-black/60 w-full h-full rounded-3xl flex flex-col justify-center items-center">

              <h1 className="text-5xl font-bold text-white">
                Shop Collection
              </h1>

              <p className="text-gray-200 mt-3 text-lg">
                Discover premium fashion curated for you.
              </p>

            </div>
          </div>

          {/* Search & Filters */}

          <div className="bg-white rounded-3xl shadow-lg p-6 mb-10">

            <div className="grid md:grid-cols-4 gap-5">

              <input
                type="text"
                placeholder="🔍 Search Products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-600"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border rounded-xl px-4 py-3"
              >
                <option value="All">All Categories</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Shoes">Shoes</option>
                <option value="Accessories">Accessories</option>
              </select>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border rounded-xl px-4 py-3"
              >
                <option value="">Sort Products</option>
                <option value="new">Newest</option>
                <option value="low">Price Low → High</option>
                <option value="high">Price High → Low</option>
                <option value="az">Name A-Z</option>
                <option value="za">Name Z-A</option>
              </select>

              <div className="bg-pink-600 rounded-xl flex items-center justify-center text-white font-bold">
                {filteredProducts.length} Products
              </div>

            </div>

          </div>

          {/* Products */}

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {filteredProducts.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
              >

                <div className="relative">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                    NEW
                  </span>

                </div>

                <div className="p-5">

                  <span className="text-sm text-gray-500">
                    {product.category_name}
                  </span>

                  <h2 className="text-xl font-bold mt-2">
                    {product.name}
                  </h2>

                  <div className="flex text-yellow-500 mt-2">
                    ★★★★★
                  </div>

                  <p className="text-pink-600 text-2xl font-bold mt-3">
                    KSh {Number(product.price).toLocaleString()}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                    className="block mt-5 w-full bg-black hover:bg-pink-600 text-white text-center py-3 rounded-xl transition"
                  >
                    View Product
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Shop;