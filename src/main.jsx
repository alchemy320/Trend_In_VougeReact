import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import App from "./App.jsx";

import { AuthContextProvider } from "./context/AuthContext";
import { CartContextProvider } from "./context/CartContext";
import { WishlistContextProvider } from "./context/WishlistContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <WishlistContextProvider>
        <CartContextProvider>
          <App />
        </CartContextProvider>
      </WishlistContextProvider>
    </AuthContextProvider>
  </StrictMode>
);
