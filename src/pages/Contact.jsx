import { useState } from "react";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
} from "react-icons/fi";

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
} from "react-icons/fa";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <main className="bg-gray-100 min-h-screen">

        {/* ========================= */}
        {/* HERO */}
        {/* ========================= */}

        <section className="relative bg-[#111827] text-white py-20">

          <div className="max-w-7xl mx-auto px-6 text-center">

            <p className="uppercase tracking-[5px] text-pink-400 font-semibold mb-4">
              Get In Touch
            </p>

            <h1 className="text-5xl md:text-6xl font-extrabold">
              Contact Us
            </h1>

            <p className="max-w-2xl mx-auto mt-6 text-gray-300 text-lg">
              Have a question about our products, orders, or services?
              We'd love to hear from you.
            </p>

          </div>

        </section>

        {/* ========================= */}
        {/* CONTACT CONTENT */}
        {/* ========================= */}

        <section className="py-16">

          <div className="max-w-7xl mx-auto px-6">

            <div className="grid lg:grid-cols-2 gap-10">

              {/* ========================= */}
              {/* COMPANY INFORMATION */}
              {/* ========================= */}

              <div className="bg-[#111827] text-white rounded-3xl shadow-xl p-8 md:p-10">

                <p className="text-pink-400 uppercase tracking-widest font-semibold">
                  Our Information
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  Trendy{" "}
                  <span className="text-pink-500">
                    InVogue
                  </span>{" "}
                  Boutique
                </h2>

                <p className="text-gray-400 mt-5 leading-7">
                  Discover premium fashion, stylish clothing,
                  shoes, accessories, and more at Trendy InVogue
                  Boutique.
                </p>

                {/* PHONE */}

                <div className="flex items-start gap-5 mt-10">

                  <div className="bg-pink-600 p-4 rounded-2xl">
                    <FiPhone size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">
                      Phone
                    </h3>

                    <a
                      href="tel:+254720730222"
                      className="text-gray-400 hover:text-pink-400 transition"
                    >
                      +254 720 730 222
                    </a>
                  </div>

                </div>

                {/* EMAIL */}

                <div className="flex items-start gap-5 mt-7">

                  <div className="bg-pink-600 p-4 rounded-2xl">
                    <FiMail size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">
                      Email
                    </h3>

                    <a
                      href="mailto:JaklineKendi@gmail.com"
                      className="text-gray-400 hover:text-pink-400 transition break-all"
                    >
                      kirkleader3@gmail.com
                    </a>
                  </div>

                </div>

                {/* LOCATION */}

                <div className="flex items-start gap-5 mt-7">

                  <div className="bg-pink-600 p-4 rounded-2xl">
                    <FiMapPin size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">
                      Location
                    </h3>

                    <p className="text-gray-400">
                      Nairobi, Kenya
                    </p>
                  </div>

                </div>

                {/* BUSINESS HOURS */}

                <div className="flex items-start gap-5 mt-7">

                  <div className="bg-pink-600 p-4 rounded-2xl">
                    <FiClock size={24} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">
                      Business Hours
                    </h3>

                    <p className="text-gray-400">
                      Monday - Saturday
                    </p>

                    <p className="text-gray-400">
                      8:00 AM - 6:00 PM
                    </p>
                  </div>

                </div>

                {/* WHATSAPP */}

                <a
                  href="https://wa.me/254720730222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-10 bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-2xl font-semibold transition"
                >
                  Chat With Us on WhatsApp
                </a>

              </div>

              {/* ========================= */}
              {/* CONTACT FORM */}
              {/* ========================= */}

              <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">

                <p className="text-pink-600 uppercase tracking-widest font-semibold">
                  Send Us A Message
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  We'd Love To Hear From You
                </h2>

                <p className="text-gray-500 mt-4">
                  Fill in the form below and send us your message.
                </p>

                {submitted && (
                  <div className="mt-6 bg-green-100 border border-green-300 text-green-700 px-5 py-4 rounded-xl">
                    Thank you! Your message has been received.
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >

                  {/* NAME */}

                  <div>

                    <label className="block font-semibold mb-2">
                      Your Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition"
                    />

                  </div>

                  {/* EMAIL */}

                  <div>

                    <label className="block font-semibold mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition"
                    />

                  </div>

                  {/* MESSAGE */}

                  <div>

                    <label className="block font-semibold mb-2">
                      Message
                    </label>

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      rows="6"
                      required
                      className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none resize-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100 transition"
                    />

                  </div>

                  {/* SEND */}

                  <button
                    type="submit"
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition shadow-lg"
                  >
                    <FiSend size={20} />
                    Send Message
                  </button>

                </form>

              </div>

            </div>

          </div>

        </section>

        {/* ========================= */}
        {/* SOCIAL MEDIA */}
        {/* ========================= */}

        <section className="pb-16">

          <div className="max-w-7xl mx-auto px-6">

            <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10 text-center">

              <h2 className="text-3xl md:text-4xl font-bold">
                Follow Trendy InVogue Boutique
              </h2>

              <p className="text-gray-500 mt-3">
                Stay updated with our latest fashion,
                products, and offers.
              </p>

              {/* SOCIAL BUTTONS */}

              <div className="flex flex-wrap justify-center gap-5 mt-8">

                {/* INSTAGRAM */}

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-7 py-4 rounded-full bg-pink-100 text-pink-600 font-semibold hover:bg-pink-600 hover:text-white transition duration-300 hover:-translate-y-1 shadow-sm"
                >
                  <FaInstagram size={22} />
                  Instagram
                </a>

                {/* FACEBOOK */}

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-7 py-4 rounded-full bg-blue-100 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition duration-300 hover:-translate-y-1 shadow-sm"
                >
                  <FaFacebookF size={20} />
                  Facebook
                </a>

                {/* TIKTOK */}

                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-7 py-4 rounded-full bg-gray-200 text-gray-900 font-semibold hover:bg-black hover:text-white transition duration-300 hover:-translate-y-1 shadow-sm"
                >
                  <FaTiktok size={20} />
                  TikTok
                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default Contact;