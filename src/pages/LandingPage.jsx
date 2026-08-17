import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import TrendingProducts from "../components/home/TrendingProducts";
import NewArrivals from "../components/home/NewArrivals";
import FeaturedProducts from "../components/home/FeaturedProducts";
import Footer from "../components/layout/Footer";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <TrendingProducts />
      <NewArrivals />
      <FeaturedProducts />
      <Footer />
    </>
  );
};

export default LandingPage;
