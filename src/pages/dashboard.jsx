// src/pages/dashboard.jsx
import BackButton from "../components/backButton.jsx";

export default function Dashboard({ user, onNavigate }) {
  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white">
      {/* Back Button */}
      <div className="p-4">
        <BackButton onBack={() => onNavigate("landing")} />
      </div>

      {/* Hero Section */}
      <div className="relative h-72 w-full bg-gradient-to-r from-emerald-600 to-emerald-700">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />

        <div className="absolute bottom-6 left-6">
          <h1 className="text-3xl font-bold">
            Welcome, {user?.name || "Guest"}
          </h1>
          <p className="text-gray-300 mt-1">
            What would you like to cook today?
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 space-y-5 max-w-2xl mx-auto">
        <button
          onClick={() => onNavigate("scanner")}
          className="w-full bg-emerald-600 hover:bg-emerald-500 py-4 rounded-xl 
                     text-lg font-semibold shadow-md transition"
        >
          📸 Scan Your Ingredients
        </button>

        <button
          onClick={() => onNavigate("ingredients")}
          className="w-full bg-[#1a1a1a] hover:bg-[#222] border border-[#333] py-4 
                     rounded-xl text-lg font-semibold transition"
        >
          📝 Select Ingredients Manually
        </button>

        <button
          onClick={() => onNavigate("recipes")}
          className="w-full bg-[#1a1a1a] hover:bg-[#222] border border-[#333] py-4 
                     rounded-xl text-lg font-semibold transition"
        >
          🍲 View Suggested Recipes
        </button>
      </div>
    </div>
  );
}
