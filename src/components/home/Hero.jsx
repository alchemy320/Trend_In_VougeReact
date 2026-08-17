import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative h-[90vh] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-6">

        <span className="uppercase tracking-[6px] text-pink-400 font-semibold mb-4">
          Trendy InVogue Boutique
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight max-w-4xl">
          Luxury Streetwear <br /> Meets Elegance
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-200">
          Discover premium clothing, sneakers, accessories and designer fashion
          curated for people who want to stand out.
        </p>

        <div className="flex flex-wrap gap-6 mt-10">

          <Link
            to="/men"
            className="bg-pink-600 hover:bg-pink-700 px-8 py-4 rounded-xl font-semibold transition duration-300"
          >
            Shop Men
          </Link>

          <Link
            to="/women"
            className="border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-xl font-semibold transition duration-300"
          >
            Shop Women
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Hero;