import {BackButton} from "../components/backButton.jsx";

export default function Dashboard({ user, onNavigate }) {
  return (
    <div className="min-h-screen bg-[#0A0E27] text-white">
      {/* Back Button */}
      <div className="p-4">
        <BackButton onBack={() => onNavigate("landing")} />
      </div>

      {/* Hero Section */}
      <div className="relative h-72 w-full bg-linear-to-br from-blue-900 to-blue-200">
        <div className="absolute inset-0 bg-linear-to-b from-black/20 to-black/40" />

        <div className="absolute bottom-6 left-6">
          <h1 className="text-3xl font-bold text-white">
            Welcome, {user?.name || "Guest"}
          </h1>
          <p className="text-white/90 mt-1">
            What would you like to cook today?
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 space-y-5 max-w-2xl mx-auto">
        <button
          onClick={() => onNavigate("scanner")}
          className="w-full bg-[#E8B86D] hover:bg-[#d4a55a] text-[#0A0E27] py-4 rounded-xl 
                     text-lg font-semibold shadow-md transition"
        >
          📸 Scan Your Ingredients
        </button>

        <button
          onClick={() => onNavigate("ingredients")}
          className="w-full bg-[#1A1F3A] hover:bg-[#252b4a] border-2 border-[#E8B86D]/30 py-4 
                     rounded-xl text-lg font-semibold transition"
        >
          📝 Select Ingredients Manually
        </button>

        <button
          onClick={() => onNavigate("recipes")}
          className="w-full bg-[#1A1F3A] hover:bg-[#252b4a] border-2 border-[#E8B86D]/30 py-4 
                     rounded-xl text-lg font-semibold transition"
        >
          🍲 View Suggested Recipes
        </button>
      </div>
    </div>
  );
}