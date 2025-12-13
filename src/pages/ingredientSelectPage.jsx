import { useState } from "react";
import { NigerianIngredients } from "../data/ingredientList.js";
import { SuggestedRecipes, recipeDB } from "../data/recipeDB.js";
import { ArrowLeft } from "lucide-react";
import { generateRecipeFromAI } from "../utils/generateRecipe.js";

export default function IngredientSelectPage({ onBack, onGenerateRecipes }) {
  const [search, setSearch] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);
  const [customIngredients, setCustomIngredients] = useState([]);

  const allIngredients = [...NigerianIngredients, ...customIngredients];

  const filtered = search.trim().length === 0
    ? allIngredients
    : allIngredients.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );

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
    if (selectedIngredients.includes(ingredientName)) {
      setSelectedIngredients(selectedIngredients.filter(i => i !== ingredientName));
    } else {
      setSelectedIngredients([...selectedIngredients, ingredientName]);
    }
  };

  const handleGenerateRecipe = async () => {
    if (selectedIngredients.length === 0) return;

    setLoadingRecipes(true);

    const recipeScores = {};

    selectedIngredients.forEach(ing => {
      const normalizedIng = ing.toLowerCase();
      
      Object.keys(recipeDB).forEach(dbIng => {
        if (
          normalizedIng.includes(dbIng.toLowerCase()) || 
          dbIng.toLowerCase().includes(normalizedIng)
        ) {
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

    if (matches.length === 0) {
      const aiRecipe = await generateRecipeFromAI(selectedIngredients);
      if (aiRecipe) matches = [aiRecipe];
    }

    setLoadingRecipes(false);
    onGenerateRecipes(matches, selectedIngredients);
  };

  return (
    <div className="min-h-screen bg-[#0A0E27] text-white px-5 py-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 bg-[#1A1F3A] rounded-full hover:bg-[#252b4a] transition"
        >
          <ArrowLeft className="text-[#E8B86D]" />
        </button>
        <h1 className="text-xl font-semibold">Select Ingredients</h1>
      </div>

      {selectedIngredients.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedIngredients.map(ing => (
              <span 
                key={ing}
                className="bg-[#E8B86D]/20 border border-[#E8B86D] text-[#E8B86D] px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {ing}
                <button 
                  onClick={() => handleSelect(ing)}
                  className="text-[#E8B86D] hover:text-red-300 font-bold"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <button
            onClick={handleGenerateRecipe}
            disabled={loadingRecipes}
            className="w-full bg-[#E8B86D] hover:bg-[#d4a55a] text-[#0A0E27] py-3 rounded-lg 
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
        className="w-full p-3 rounded-lg bg-[#1A1F3A] text-white border-2 border-[#E8B86D]/30 
                   focus:border-[#E8B86D] outline-none mb-5"
      />

      {showAddCustom && (
        <button
          onClick={handleAddCustomIngredient}
          className="w-full mb-4 bg-[#1A1F3A] hover:bg-[#252b4a] border-2 border-[#E8B86D] 
                     text-[#E8B86D] py-3 rounded-lg font-semibold transition"
        >
          + Add "{search}" as custom ingredient
        </button>
      )}

      <div className="grid grid-cols-2 gap-4 mb-8">
        {filtered.map((item) => (
          <button
            key={item.name}
            onClick={() => handleSelect(item.name)}
            className={`bg-[#1A1F3A] rounded-xl p-3 shadow-md hover:border-[#E8B86D]
                       border-2 transition relative overflow-hidden
                       ${selectedIngredients.includes(item.name) 
                         ? 'border-[#E8B86D] bg-[#E8B86D]/10' 
                         : 'border-[#2A3150]'}`}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-28 rounded-lg object-cover"
              />
            ) : (
              <div className="w-full h-28 rounded-lg bg-[#0A0E27] flex items-center justify-center">
                <span className="text-4xl">🥘</span>
              </div>
            )}
            <p className="mt-2 text-center text-sm font-medium">{item.name}</p>

            {selectedIngredients.includes(item.name) && (
              <div className="absolute top-2 right-2 bg-[#E8B86D] rounded-full w-6 h-6 flex items-center justify-center text-[#0A0E27] font-bold">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 && !showAddCustom && (
        <p className="text-center mt-10 text-gray-400">No ingredient found.</p>
      )}
    </div>
  );
}