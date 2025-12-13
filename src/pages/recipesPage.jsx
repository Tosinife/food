// ========== RecipesPage.jsx ==========
import {RecipeCard} from "../components/recipeCard.jsx";
import { SuggestedRecipes } from "../data/recipeDB.js";
import { ArrowLeft } from "lucide-react";

export function RecipesPage({ onBack }) {
  return (
    <div className="min-h-screen bg-white p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-3 bg-blue-50 border-2 border-blue-200 rounded-full 
                     hover:bg-blue-100 transition-all shadow-sm"
        >
          <ArrowLeft className="text-blue-600 w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-blue-900">Suggested Recipes</h1>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {SuggestedRecipes.map((r) => (
          <RecipeCard key={r.title} recipe={r} />
        ))}
      </div>
    </div>
  );
}