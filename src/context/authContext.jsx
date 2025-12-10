// src/context/authContext.jsx
import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Simple in-memory user storage
  const [users, setUsers] = useState([]);

  const register = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
    localStorage.setItem("users", JSON.stringify([...users, newUser]));
  };

  const login = ({ email, password }) => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || users;
    const found = storedUsers.find(u => u.email === email && u.password === password);
    if (found) {
      setUser({ name: found.name, email: found.email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}
