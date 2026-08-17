import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

// ==========================================
// PUBLIC PAGES
// ==========================================

import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Products from "./pages/Products";
import Shop from "./pages/Shop";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Categories from "./pages/Categories";
import Trending from "./pages/Trending";
import Contact from "./pages/Contact";
import SearchResults from "./pages/SearchResults";
import Shoes from "./pages/Shoes";
import ProfilePage from "./pages/ProfilePage";

// ==========================================
// CHECKOUT
// ==========================================

import Checkout from "./pages/Checkout";
import MpesaCheckout from "./pages/MpesaCheckout";

// ==========================================
// ADMIN PAGES
// ==========================================

import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/Admin/AdminProducts";
import AdminCategories from "./pages/AdminCategories";
import AdminOrders from "./pages/AdminOrders";
import AdminLayout from "./pages/Admin/AdminLayout";

// ==========================================
// ERROR PAGES
// ==========================================

import NotAuthorized from "./pages/NotAuthorized";
import NotFound from "./pages/NotFound";

// ==========================================
// AUTHENTICATION
// ==========================================

import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* ==========================================
            HOME
        ========================================== */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        {/* ==========================================
            AUTHENTICATION
        ========================================== */}

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* ==========================================
            PRODUCTS / SHOPPING
        ========================================== */}

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/shop"
          element={<Shop />}
        />

        <Route
          path="/shoes"
          element={<Shoes />}
        />

        <Route
          path="/women"
          element={<Women />}
        />

        <Route
          path="/men"
          element={<Men />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/trending"
          element={<Trending />}
        />

        <Route
          path="/search"
          element={<SearchResults />}
        />

        {/* ==========================================
            USER FEATURES
        ========================================== */}

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* ==========================================
            CHECKOUT
        ========================================== */}

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mpesa-checkout"
          element={
            <ProtectedRoute>
              <MpesaCheckout />
            </ProtectedRoute>
          }
        />

        {/* ==========================================
            CONTACT
        ========================================== */}

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* =====================================================
            ADMIN SECTION
            ===================================================== */}

        <Route
          path="/admin"
          element={
            <AdminLayout />
          }
        >

          {/* /admin */}

          <Route
            index
            element={<AdminDashboard />}
          />

          {/* /admin/products */}

          <Route
            path="products"
            element={<AdminProducts />}
          />

          {/* /admin/categories */}

          <Route
            path="categories"
            element={<AdminCategories />}
          />

          {/* /admin/orders */}

          <Route
            path="orders"
            element={<AdminOrders />}
          />

        </Route>

        {/* ==========================================
            ERROR PAGES
        ========================================== */}

        <Route
          path="/unauthorized"
          element={<NotAuthorized />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </Router>
  );
}

export default App;