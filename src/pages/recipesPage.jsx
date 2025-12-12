import RecipeCard from "../components/RecipeCard.jsx";
import { SuggestedRecipes } from "../data/recipeDB.js";
import { ArrowLeft, ChefHat } from "lucide-react";

export default function RecipesPage({ onBack }) {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white p-6">
      {/* Header with Chef Hat */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="p-2 bg-[#1a1a1a] rounded-full hover:bg-[#222] transition"
          >
            <ArrowLeft className="text-emerald-400" />
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <ChefHat className="w-10 h-10 text-emerald-600" />
            <h1 className="text-3xl font-bold text-gray-900">Nigerian Meal Finder</h1>
          </div>
          <p className="text-gray-600 flex items-center gap-2">
            <span className="text-yellow-500">✨</span>
            Powered by AI - Search any ingredient for authentic Nigerian recipes
          </p>
        </div>
      </div>

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 gap-5">
        {SuggestedRecipes.map((r) => (
          <RecipeCard key={r.title} recipe={r} />
        ))}
      </div>
    </div>
  );
}