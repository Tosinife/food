// src/pages/RecipesPage.jsx

import RecipeCard from "../components/recipeCard.jsx";
import { SuggestedRecipes } from "../data/recipeDB.js";
import { ArrowLeft } from "lucide-react";

export default function RecipesPage({ onBack }) {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 bg-[#1a1a1a] rounded-full hover:bg-[#222] transition"
        >
          <ArrowLeft className="text-emerald-400" />
        </button>
        <h1 className="text-xl font-semibold">Suggested Recipes</h1>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {SuggestedRecipes.map((r) => (
          <RecipeCard key={r.name} recipe={r} />
        ))}
      </div>
    </div>
  );
}
