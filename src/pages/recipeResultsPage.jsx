
// ========== RecipeResultsPage.jsx ==========
import { ChefHat } from "lucide-react";
import { ArrowLeft } from "lucide-react";

export function RecipeResultsPage({ recipes, ingredients, onBack, onOpenRecipe }) {
  return (
    <div className="min-h-screen bg-white p-6">

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="p-3 bg-blue-50 border-2 border-blue-200 rounded-full 
                       hover:bg-blue-100 transition-all shadow-sm"
          >
            <ArrowLeft className="text-blue-600 w-5 h-5" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <ChefHat className="w-12 h-12 text-white" />
            <h1 className="text-3xl font-bold text-white">Meals Found</h1>
          </div>
          <p className="text-blue-50">
            Click a meal below to view full recipe details.
          </p>
        </div>
      </div>

      <div className="bg-blue-50 border-2 border-blue-600 rounded-xl p-4 mb-6 shadow-md">
        <p className="text-blue-700 text-sm font-semibold">
          ✨ Found <strong>{recipes.length}</strong> Nigerian meal{recipes.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="space-y-4">
        {recipes.map((recipe, index) => (
          <button
            key={index}
            onClick={() => onOpenRecipe(recipe)}
            className="w-full bg-white hover:bg-blue-50 border-2 border-blue-200 
                       hover:border-blue-600 p-5 rounded-xl text-left transition-all 
                       shadow-md hover:shadow-lg transform hover:scale-[1.01]"
          >
            <p className="text-lg font-bold text-blue-700">
              {index + 1}. {recipe.title}
            </p>
          </button>
        ))}
      </div>

    </div>
  );
}