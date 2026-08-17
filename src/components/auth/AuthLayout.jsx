const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">

        <div className="text-center text-white px-12">

          <h1 className="text-5xl font-extrabold tracking-wide mb-6">
            Trendy InVogue
          </h1>

          <h2 className="text-3xl font-light mb-8">
            Boutique
          </h2>

          <div className="w-24 h-1 bg-pink-500 mx-auto mb-8 rounded-full"></div>

          <p className="text-xl text-gray-300 leading-relaxed">
            Discover Luxury.
            <br />
            Wear Confidence.
          </p>

          <p className="mt-10 text-gray-400 italic">
            Fashion that speaks before you do.
          </p>

        </div>

      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center bg-gray-100 px-6 py-10">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {title}
          </h2>

          <p className="text-gray-500 mb-8">
            {subtitle}
          </p>

          {children}

        </div>

      </div>

    </div>
  );
};

export default AuthLayout;