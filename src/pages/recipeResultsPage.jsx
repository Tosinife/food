import RecipeCard from "../components/RecipeCard.jsx";
import { ArrowLeft, ChefHat } from "lucide-react";

export default function RecipeResultsPage({ recipes, ingredients, onBack }) {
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

      {/* Ingredients Used */}
      {ingredients && ingredients.length > 0 && (
        <div className="mb-6 bg-[#1a1a1a] rounded-lg p-4">
          <p className="text-sm text-gray-400 mb-2">Ingredients Used:</p>
          <div className="flex flex-wrap gap-2">
            {ingredients.map((ing, idx) => (
              <span 
                key={idx}
                className="bg-emerald-600 px-3 py-1 rounded-full text-sm"
              >
                {ing}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Results Summary */}
      <div className="bg-emerald-900/20 border border-emerald-500 rounded-lg p-4 mb-6">
        <p className="text-emerald-300 text-sm">
          ✨ Found <strong>{recipes.length}</strong> Nigerian meal{recipes.length === 1 ? '' : 's'}
          {ingredients && ingredients.length > 1 && (
            <span> using your {ingredients.length} ingredients</span>
          )}
        </p>
      </div>

      {/* Recipe Results */}
      <h2 className="text-2xl font-bold mb-4 text-emerald-400">
        🍲 Nigerian Recipes for You:
      </h2>
      
      <div className="grid grid-cols-1 gap-5">
        {recipes.map((recipe, idx) => (
          <RecipeCard key={idx} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}