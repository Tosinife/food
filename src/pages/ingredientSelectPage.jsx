import { useState } from "react";
import { NigerianIngredients } from "../data/ingredientList.js";
import { SuggestedRecipes, recipeDB } from "../data/recipeDB.js";
import RecipeCard from "../components/recipeCard.jsx";
import { ArrowLeft } from "lucide-react";
import { generateRecipeFromAI } from "../utils/generateRecipe.js";

export default function IngredientSelectPage({ onBack }) {
  const [search, setSearch] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [suggestedRecipes, setSuggestedRecipes] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);
  const [customIngredients, setCustomIngredients] = useState([]);

  const allIngredients = [...NigerianIngredients, ...customIngredients];

  const filtered = search.trim().length === 0
    ? allIngredients
    : allIngredients.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );

  // Add custom ingredient if searching for something not in list
  const showAddCustom = search.trim().length > 0 && 
                        !allIngredients.some(i => i.name.toLowerCase() === search.toLowerCase());

  const handleAddCustomIngredient = () => {
    const newIngredient = {
      name: search,
      image: null,
      isCustom: true
    };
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

  const handleGenerateRecipe = async () => {
    if (selectedIngredients.length === 0) return;

    setLoadingRecipes(true);
    setSuggestedRecipes([]);

    // First try to find matches in database
    const recipeScores = {};
    
    selectedIngredients.forEach(ing => {
      const normalizedIng = ing.toLowerCase();
      
      Object.keys(recipeDB).forEach(dbIng => {
        if (normalizedIng.includes(dbIng.toLowerCase()) || 
            dbIng.toLowerCase().includes(normalizedIng)) {
          recipeDB[dbIng].forEach(recipeName => {
            recipeScores[recipeName] = (recipeScores[recipeName] || 0) + 1;
          });
        }
      });
    });

    const sortedRecipes = Object.entries(recipeScores)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);

    let matches = SuggestedRecipes.filter(recipe => 
      sortedRecipes.includes(recipe.title)
    );

    // If no matches or user wants AI recipe, generate from AI
    if (matches.length === 0) {
      const aiRecipe = await generateRecipeFromAI(selectedIngredients);
      if (aiRecipe) {
        matches = [aiRecipe];
      }
    }

    setSuggestedRecipes(matches);
    setLoadingRecipes(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white px-5 py-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 bg-[#1a1a1a] rounded-full hover:bg-[#222] transition"
        >
          <ArrowLeft className="text-emerald-400" />
        </button>
        <h1 className="text-xl font-semibold">Select Ingredients</h1>
      </div>

      {selectedIngredients.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedIngredients.map(ing => (
              <span 
                key={ing}
                className="bg-emerald-600 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {ing}
                <button 
                  onClick={() => handleSelect(ing)}
                  className="text-white hover:text-red-300"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <button
            onClick={handleGenerateRecipe}
            disabled={loadingRecipes}
            className="w-full bg-emerald-600 hover:bg-emerald-500 py-3 rounded-lg 
                       font-semibold transition disabled:opacity-50"
          >
            {loadingRecipes ? "Generating Recipe..." : "🍳 Generate Recipe"}
          </button>
        </div>
      )}

      <input
        type="text"
        placeholder="Search or add ingredients..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-lg bg-[#1a1a1a] text-white border border-[#333] 
                   focus:border-emerald-500 outline-none mb-5"
      />

      {showAddCustom && (
        <button
          onClick={handleAddCustomIngredient}
          className="w-full mb-4 bg-blue-600 hover:bg-blue-500 py-3 rounded-lg 
                     font-semibold transition"
        >
          + Add "{search}" as custom ingredient
        </button>
      )}

      <div className="grid grid-cols-2 gap-4 mb-8">
        {filtered.map((item) => (
          <button
            key={item.name}
            onClick={() => handleSelect(item.name)}
            className={`bg-[#141414] rounded-xl p-3 shadow-md hover:border-emerald-500
                       border-2 transition relative overflow-hidden
                       ${selectedIngredients.includes(item.name) 
                         ? 'border-emerald-500 bg-emerald-900/20' 
                         : 'border-[#222]'}`}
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

      {loadingRecipes && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto"></div>
          <p className="mt-4 text-emerald-400">Creating your recipe...</p>
        </div>
      )}

      {suggestedRecipes.length > 0 && !loadingRecipes && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4 text-emerald-400">
            🍲 Recipe for Your Ingredients:
          </h2>
          <div className="grid grid-cols-1 gap-5">
            {suggestedRecipes.map((recipe, idx) => (
              <RecipeCard key={idx} recipe={recipe} />
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 && !showAddCustom && (
        <p className="text-center mt-10 text-gray-400">No ingredient found.</p>
      )}
    </div>
  );
}