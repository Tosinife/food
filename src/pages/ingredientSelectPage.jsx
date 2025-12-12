import { useState } from "react";
import { NigerianIngredients } from "../data/ingredientList.js";
import { SuggestedRecipes, recipeDB } from "../data/recipeDB.js";
import { ArrowLeft, ChefHat } from "lucide-react";
import { fetchHybridRecipes } from "../utils/fetchRecipes";


export default function IngredientSelectPage({ onBack, onShowResults }) {
  const [search, setSearch] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);
  const [customIngredients, setCustomIngredients] = useState([]);
  const [results, setResults] = useState([]);

  const allIngredients = [...NigerianIngredients, ...customIngredients];

  const filtered = search.trim().length === 0
    ? allIngredients
    : allIngredients.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );

  const showAddCustom = search.trim().length > 0 &&
                        !allIngredients.some(i => i.name.toLowerCase() === search.toLowerCase());

  const handleAddCustomIngredient = () => {
    const newIngredient = { name: search, image: null, isCustom: true };
    setCustomIngredients(prev => [...prev, newIngredient]);
    handleSelect(search);
    setSearch("");
  };

  const handleSelect = (ingredientName) => {
    const newSelected = selectedIngredients.includes(ingredientName)
      ? selectedIngredients.filter(i => i !== ingredientName)
      : [...selectedIngredients, ingredientName];
    setSelectedIngredients(newSelected);
  };

  // -------------------------------
  // Filter Local Recipes
  // -------------------------------
  const filterLocalRecipes = (selectedIngs) => {
    const selectedLower = selectedIngs.map(i => i.toLowerCase());
    const recipeScores = {};

    selectedLower.forEach(ing => {
      Object.keys(recipeDB).forEach(dbIng => {
        if (ing.includes(dbIng.toLowerCase()) || dbIng.toLowerCase().includes(ing)) {
          recipeDB[dbIng].forEach(recipeName => {
            recipeScores[recipeName] = (recipeScores[recipeName] || 0) + 1;
          });
        }
      });
    });

    const sortedRecipes = Object.entries(recipeScores)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);

    return SuggestedRecipes.filter(recipe => sortedRecipes.includes(recipe.title));
  };

  // -------------------------------
  // 🔥 Handle Recipe Generation (Hybrid)
  // -------------------------------
  const handleGenerateRecipe = async () => {
    if (selectedIngredients.length === 0) return;
    setLoadingRecipes(true);

    try {
      // Fetch hybrid recipes (Spoonacular + AI)
      const hybridRecipes = await fetchHybridRecipes(selectedIngredients, 5);

      // Combine with local DB matches
      const localMatches = filterLocalRecipes(selectedIngredients);
      let all = [...hybridRecipes, ...localMatches];

      // Deduplicate by title
      all = all.filter(
        (v, i, a) =>
          a.findIndex(t => t.title.toLowerCase() === v.title.toLowerCase()) === i
      );

      if (all.length === 0) {
        alert("No recipes found.");
        return;
      }

      setResults(all);
      onShowResults(all, selectedIngredients);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch recipes.");
    } finally {
      setLoadingRecipes(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white px-5 py-6">
      {/* Header */}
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
            Hybrid AI + Spoonacular + Local Recipes
          </p>
        </div>
      </div>

      {/* Selected Ingredients */}
      {selectedIngredients.length > 0 && (
        <div className="mb-6 bg-[#1a1a1a] rounded-lg p-4">
          <p className="text-sm text-gray-400 mb-2">Selected Ingredients:</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedIngredients.map(ing => (
              <span
                key={ing}
                className="bg-emerald-600 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {ing}
                <button
                  onClick={() => handleSelect(ing)}
                  className="text-white hover:text-red-300 font-bold"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <button
            onClick={handleGenerateRecipe}
            disabled={loadingRecipes}
            className="w-full bg-emerald-600 hover:bg-emerald-500 py-3 rounded-lg font-semibold transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loadingRecipes ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Searching recipes...
              </>
            ) : (
              <>🔍 Find Recipes</>
            )}
          </button>
        </div>
      )}

      {/* Ingredient Search */}
      <input
        type="text"
        placeholder="Enter an ingredient..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg bg-[#1a1a1a] text-white border border-[#333] focus:border-emerald-500 outline-none mb-5"
      />

      {showAddCustom && (
        <button
          onClick={handleAddCustomIngredient}
          className="w-full mb-4 bg-blue-600 hover:bg-blue-500 py-3 rounded-lg font-semibold transition"
        >
          + Add "{search}" as custom ingredient
        </button>
      )}

      {/* Ingredient Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {filtered.map(item => (
          <button
            key={item.name}
            onClick={() => handleSelect(item.name)}
            className={`bg-[#141414] rounded-xl p-3 shadow-md hover:border-emerald-500 border-2 transition relative overflow-hidden
                      ${selectedIngredients.includes(item.name) ? 'border-emerald-500 bg-emerald-900/20' : 'border-[#222]'}`}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-28 rounded-lg object-cover"
              />
            ) : (
              <div className="w-full h-28 rounded-lg bg-[#222] flex items-center justify-center">
                <span className="text-4xl">🥘</span>
              </div>
            )}
            <p className="mt-2 text-center text-sm font-medium">{item.name}</p>
            {selectedIngredients.includes(item.name) && (
              <div className="absolute top-2 right-2 bg-emerald-500 rounded-full w-6 h-6 flex items-center justify-center">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
