
import {
  useEffect,
  useState,
} from "react";

import AuthContext from "./authContextInstance";

import api from "../services/api";

// export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("weatherwear_user");

    try {
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      sessionStorage.removeItem("weatherwear_user");
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  // Restore an existing authenticated session
  useEffect(() => {
    let isActive = true;

    const restoreSession = async () => {
      const token = sessionStorage.getItem("weatherwear_token");

      if (!token) {
        if (isActive) {
          setUser(null);
          setLoading(false);
        }
        return;
      }

      try {
        const response = await api.get("/auth/me");

        if (isActive && response.data.success) {
          setUser(response.data.user);

          sessionStorage.setItem(
            "weatherwear_user",
            JSON.stringify(response.data.user)
          );
        }
      } catch {
        if (isActive) {
          sessionStorage.removeItem("weatherwear_token");
          sessionStorage.removeItem("weatherwear_user");
          setUser(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isActive = false;
    };
  }, []);

  // Login
  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    const { token, user } = response.data;

    sessionStorage.setItem("weatherwear_token", token);
    sessionStorage.setItem(
      "weatherwear_user",
      JSON.stringify(user)
    );

    setUser(user);

    return response.data;
  };

  // Register
  const register = async (userData) => {
    const response = await api.post("/auth/register", userData);

    const { token, user } = response.data;

    sessionStorage.setItem("weatherwear_token", token);
    sessionStorage.setItem(
      "weatherwear_user",
      JSON.stringify(user)
    );

    setUser(user);

    return response.data;
  };

  // Logout
  const logout = () => {
    sessionStorage.removeItem("weatherwear_token");
    sessionStorage.removeItem("weatherwear_user");

    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// export const useAuth = () => {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error("useAuth must be used inside AuthProvider");
//   }

//   return context;
// };
