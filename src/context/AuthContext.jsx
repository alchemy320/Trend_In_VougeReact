import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(
    localStorage.getItem("access_token") || ""
  );

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");

    try {
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error("Error reading stored user:", error);
      return null;
    }
  });

  // ==========================================
  // CHECK IF CURRENT USER IS ADMIN
  // ==========================================

  const isAdmin = Boolean(
    user?.is_staff || user?.is_superuser
  );

  // ==========================================
  // LOGOUT
  // ==========================================

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");

    setToken("");
    setUser(null);

    // Redirect to login page
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
        user,
        setUser,
        logout,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};