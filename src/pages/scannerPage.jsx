import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import IngredientScanner from "../components/ingredientScanner.jsx";

export default function ScannerPage({ onBack, onShowResults }) {
  const [detectedIngredients, setDetectedIngredients] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);

  const handleIngredientsDetected = (ingredients) => {
    setDetectedIngredients(prev => {
      const merged = [...prev];
      ingredients.forEach(i => {
        if (!merged.includes(i)) merged.push(i);
      });
      return merged;
    });
  };

  const handleSearchRecipes = () => {
    if (detectedIngredients.length === 0) return;
    onShowResults(null, detectedIngredients);   // SAME as manual ingredient selection
  };

  const removeIngredient = (ing) => {
    setDetectedIngredients(prev =>
      prev.filter(item => item !== ing)
    );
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

      {/* Scanner */}
      <IngredientScanner onIngredientsDetected={handleIngredientsDetected} />

      {/* Selected Ingredients */}
      {detectedIngredients.length > 0 && (
        <div className="bg-[#1a1a1a] p-4 rounded-lg mt-6">
          <p className="text-gray-400 mb-2">Detected Ingredients:</p>
          <div className="flex flex-wrap gap-2">
            {detectedIngredients.map((ing) => (
              <span
                key={ing}
                className="bg-emerald-600 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {ing}
                <button
                  onClick={() => removeIngredient(ing)}
                  className="text-white hover:text-red-300"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearchRecipes}
            className="mt-4 w-full bg-emerald-600 hover:bg-emerald-500 py-3 rounded-lg font-semibold"
          >
            🔍 Find Meals Using All These Ingredients
          </button>
        </div>
      )}

      {loadingRecipes && (
        <div className="mt-8 text-center text-emerald-400">
          Searching for meals...
        </div>
      )}
    </div>
  );
}
