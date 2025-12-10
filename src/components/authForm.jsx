// src/components/AuthForm.jsx
import { useState, useContext } from "react";
import BackButton from "../components/backButton.jsx";
import { AuthContext } from "../context/authContext.jsx";

export default function AuthForm({ mode = "signup", onLogin, onBack, onSwitchMode }) {
  const { login, register } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "signup" && (!name || !email || !password)) {
      setError("All fields are required for signup.");
      return;
    }
    if (mode === "login" && (!email || !password)) {
      setError("Email and password are required for login.");
      return;
    }

    if (mode === "signup") {
      register({ name, email, password });
      onLogin({ name, email });
    }

    if (mode === "login") {
      const success = login({ email, password });
      if (!success) {
        setError("Incorrect email or password.");
        return;
      }
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const user = storedUsers.find(u => u.email === email);
      onLogin({ name: user.name, email: user.email });
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded shadow-md w-96 mx-auto mt-10">
      <div className="mb-4">
        <BackButton onBack={onBack} />
      </div>

      <h2 className="text-2xl font-bold mb-4 text-center text-gray-900 dark:text-white">
        {mode === "signup" ? "Create Account" : "Sign In"}
      </h2>

      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

      <form onSubmit={handleSubmit}>
        {mode === "signup" && (
          <>
            <label className="block text-gray-700 dark:text-gray-300 mb-2">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white mb-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </>
        )}

        <label className="block text-gray-700 dark:text-gray-300 mb-2">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white mb-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block text-gray-700 dark:text-gray-300 mb-2">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full p-2 border rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="mt-4 w-full bg-orange-600 text-white p-2 rounded hover:bg-orange-700 transition"
        >
          {mode === "signup" ? "Sign Up" : "Sign In"}
        </button>
      </form>

      <p className="mt-4 text-center text-gray-700 dark:text-gray-300">
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <span className="text-orange-600 cursor-pointer" onClick={() => onSwitchMode("login")}>
              Login
            </span>
          </>
        ) : (
          <>
            Don't have an account?{" "}
            <span className="text-orange-600 cursor-pointer" onClick={() => onSwitchMode("signup")}>
              Sign Up
            </span>
          </>
        )}
      </p>
    </div>
  );
}
