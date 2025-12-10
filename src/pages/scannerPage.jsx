import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import IngredientScanner from "../components/ingredientScanner.jsx";
import RecipeCard from "../components/recipeCard.jsx";
import { generateRecipeFromAI } from "../utils/generateRecipe.js";

export default function ScannerPage({ onBack }) {
  const [detectedIngredients, setDetectedIngredients] = useState([]);
  const [suggestedRecipes, setSuggestedRecipes] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);

  const handleIngredientsDetected = async (ingredients) => {
    setDetectedIngredients(ingredients);
    
    if (ingredients.length === 0) return;

    setLoadingRecipes(true);
    
    // Generate recipe from ALL detected ingredients
    const recipe = await generateRecipeFromAI(ingredients);
    
    if (recipe) {
      setSuggestedRecipes([recipe]);
    }
    
    setLoadingRecipes(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 bg-[#1a1a1a] rounded-full hover:bg-[#222] transition"
        >
          <ArrowLeft className="text-emerald-400" />
        </button>
        <h1 className="text-xl font-semibold">Scan Ingredients</h1>
      </div>

      <IngredientScanner onIngredientsDetected={handleIngredientsDetected} />

      {loadingRecipes && (
        <div className="mt-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto"></div>
          <p className="mt-4 text-emerald-400">Generating recipe for you...</p>
        </div>
      )}

      {suggestedRecipes.length > 0 && !loadingRecipes && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 text-emerald-400">
            🍲 Recipe Suggestion:
          </h2>
          <div className="grid grid-cols-1 gap-5">
            {suggestedRecipes.map((recipe, idx) => (
              <RecipeCard key={idx} recipe={recipe} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}