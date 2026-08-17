import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart } from "react-icons/fi";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import api from "../services/api";
import { CartContext } from "../context/CartContext";

const Trending = () => {
    const { addToCart } = useContext(CartContext);

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchTrendingProducts();
    }, []);

    const fetchTrendingProducts = async () => {
        try {
            const response = await api.get("/products/products/");

            // Show newest products first
            const trending = response.data.sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );

            setProducts(trending);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <Navbar />

            <section className="bg-gray-100 min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-5xl font-bold mb-3">
                        🔥 Trending Collection
                    </h1>

                    <p className="text-gray-500 mb-10">
                        Discover the hottest products in our store.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {products.map((product) => (

                            <div
                                key={product.id}
                                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl duration-300"
                            >

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-72 object-cover"
                                />

                                <div className="p-5">

                                    <span className="text-pink-600 font-semibold">
                                        {product.category_name}
                                    </span>

                                    <h2 className="text-2xl font-bold mt-2">
                                        {product.name}
                                    </h2>

                                    <p className="text-gray-500 mt-2">
                                        {product.description}
                                    </p>

                                    <p className="text-pink-600 text-2xl font-bold mt-4">
                                        KSh {Number(product.price).toLocaleString()}
                                    </p>

                                    <div className="grid grid-cols-3 gap-3 mt-6">

                                        <button
                                            onClick={() => addToCart(product)}
                                            className="bg-pink-600 hover:bg-pink-700 text-white rounded-xl py-3 flex justify-center"
                                        >
                                            <FiShoppingCart />
                                        </button>

                                        <button
                                            className="border border-pink-600 text-pink-600 rounded-xl py-3 flex justify-center hover:bg-pink-600 hover:text-white"
                                        >
                                            <FiHeart />
                                        </button>

                                        <Link
                                            to={`/product/${product.id}`}
                                            className="bg-black text-white rounded-xl py-3 text-center hover:bg-gray-800"
                                        >
                                            View
                                        </Link>

                                    </div>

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

export default Trending;