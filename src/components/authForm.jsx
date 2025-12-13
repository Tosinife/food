// ========== AuthForm.jsx ==========
import { useState, useContext } from "react";
import { AuthContext } from "../context/authContext.jsx";
import {BackButton} from "./backButton.jsx";

export function AuthForm({ mode = "signup", onSuccess, onBack, onSwitchMode }) {
  const { login, register } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      const result = register(name, email, password);
      if (!result.success) return setError(result.message);
      onSuccess();
    }

    if (mode === "login") {
      const result = login(email, password);
      if (!result.success) return setError(result.message);
      onSuccess();
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl border-2 border-blue-200 w-96 mx-auto mt-10">
      <div className="mb-4">
        <BackButton onBack={onBack} />
      </div>

      <h2 className="text-3xl font-bold mb-6 text-center text-blue-900">
        {mode === "signup" ? "Create Account" : "Sign In"}
      </h2>

      {error && (
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3 mb-4">
          <p className="text-red-700 text-sm text-center font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {mode === "signup" && (
          <>
            <label className="block mb-2 text-blue-900 font-semibold">Name</label>
            <input
              type="text"
              value={name}
              placeholder="Enter your name"
              className="w-full p-3 border-2 border-blue-200 rounded-lg mb-4 bg-white 
                         focus:border-blue-600 outline-none transition-all"
              onChange={(e) => setName(e.target.value)}
            />
          </>
        )}

        <label className="block mb-2 text-blue-900 font-semibold">Email</label>
        <input
          type="email"
          value={email}
          placeholder="Enter your email"
          className="w-full p-3 border-2 border-blue-200 rounded-lg mb-4 bg-white 
                     focus:border-blue-600 outline-none transition-all"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="block mb-2 text-blue-900 font-semibold">Password</label>
        <input
          type="password"
          value={password}
          placeholder="Enter your password"
          className="w-full p-3 border-2 border-blue-200 rounded-lg mb-4 bg-white 
                     focus:border-blue-600 outline-none transition-all"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="mt-4 w-full bg-blue-600 text-white p-3 rounded-xl 
                     hover:bg-blue-700 transition-all font-bold shadow-lg"
        >
          {mode === "signup" ? "Sign Up" : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-gray-700">
        {mode === "signup" ? (
          <>Already have an account? <span className="text-blue-600 cursor-pointer hover:underline font-semibold" onClick={() => onSwitchMode("login")}>Login</span></>
        ) : (
          <>Don't have an account? <span className="text-blue-600 cursor-pointer hover:underline font-semibold" onClick={() => onSwitchMode("signup")}>Sign Up</span></>
        )}
      </p>
    </div>
  );
}
