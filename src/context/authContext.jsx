import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("foodmix_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Error loading user:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("foodmix_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("foodmix_user");
    }
  }, [user]);

  const register = (name, email, password) => {
    if (!name || !email || !password) {
      return { success: false, message: "All fields are required" };
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem("foodmix_users") || "[]");
    const exists = users.find(u => u.email === email);

    if (exists) {
      return { success: false, message: "Email already registered" };
    }

    // Create new user
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("foodmix_users", JSON.stringify(users));

    // Auto-login after registration
    setUser({ name, email });
    return { success: true };
  };

  const login = (email, password) => {
    if (!email || !password) {
      return { success: false, message: "Email and password required" };
    }

    const users = JSON.parse(localStorage.getItem("foodmix_users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { success: false, message: "Invalid credentials" };
    }

    setUser({ name: user.name, email: user.email });
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0E27] flex items-center justify-center">
        <div className="animate-spin h-12 w-12 border-b-2 border-[#E8B86D] rounded-full"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}