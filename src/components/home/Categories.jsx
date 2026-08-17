import { useNavigate } from "react-router-dom";

const categories = [
  {
    title: "Women's Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
  },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(
      `/products?category=${encodeURIComponent(categoryName)}`
    );
  };

  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}

        <h2 className="text-4xl font-bold text-center mb-14">
          Shop by Category
        </h2>

        {/* CATEGORY GRID */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((category) => (

            <div
              key={category.title}
              className="relative h-96 rounded-3xl overflow-hidden group shadow-xl"
            >

              {/* IMAGE */}

              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* DARK OVERLAY */}

              <div className="absolute inset-0 bg-black/45"></div>

              {/* CATEGORY CONTENT */}

              <div className="absolute bottom-8 left-8">

                <h3 className="text-3xl text-white font-bold mb-4">
                  {category.title}
                </h3>

                <button
                  type="button"
                  onClick={() =>
                    handleCategoryClick(category.title)
                  }
                  className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full transition font-semibold"
                >
                  Shop Now
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Categories;