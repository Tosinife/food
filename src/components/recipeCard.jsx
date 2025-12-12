import { useState, useEffect } from "react";

export default function RecipeCard({ recipe }) {
  const placeholderImg =
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800";

  /* ------------------------------
      FAVORITES (localStorage)
  ------------------------------ */
  const isFavoriteInitial =
    typeof window !== "undefined" &&
    localStorage.getItem("favorites")?.includes(recipe.title);

  const [isFavorite, setIsFavorite] = useState(isFavoriteInitial);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem("favorites") || "[]");

    if (favs.includes(recipe.title)) {
      favs = favs.filter((f) => f !== recipe.title);
      setIsFavorite(false);
    } else {
      favs.push(recipe.title);
      setIsFavorite(true);
    }

    localStorage.setItem("favorites", JSON.stringify(favs));
  };

  /* -----------------------------------------
      🎭 Recipe Source Label
  ----------------------------------------- */
  const getSourceBadge = () => {
    const base =
      "mb-3 border rounded px-2 py-1 w-fit text-xs font-medium inline-block";

    switch (recipe.source) {
      case "Spoonacular":
        return (
          <span className={`${base} bg-blue-900/30 border-blue-500 text-blue-300`}>
            🥄 Spoonacular Recipe
          </span>
        );
      case "MealDB":
        return (
          <span className={`${base} bg-purple-900/30 border-purple-500 text-purple-300`}>
            🍛 TheMealDB Recipe
          </span>
        );
      case "WebSearch":
        return (
          <span className={`${base} bg-yellow-900/30 border-yellow-500 text-yellow-300`}>
            🌐 Web Search Result
          </span>
        );
      case "AI":
      default:
        return (
          <span className={`${base} bg-emerald-900/30 border-emerald-500 text-emerald-300`}>
            ✨ AI Generated
          </span>
        );
    }
  };

  /* -----------------------------------------
      📤 Share to WhatsApp
  ----------------------------------------- */
  const shareWhatsApp = () => {
    const text = `Check out this recipe: ${recipe.title}\n${recipe.video || ""}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  /* -----------------------------------------
      🖨 Print the Recipe
  ----------------------------------------- */
  const printRecipe = () => {
    const printContent = document.getElementById(`recipe-${recipe.title}`);
    const WinPrint = window.open("", "", "width=900,height=900");
    WinPrint.document.write(printContent.innerHTML);
    WinPrint.document.close();
    WinPrint.focus();
    WinPrint.print();
    WinPrint.close();
  };

  return (
    <div
      id={`recipe-${recipe.title}`}
      className="bg-[#1a1a1a] rounded-lg shadow-md overflow-hidden border border-[#333]"
    >
      {/* IMAGE */}
      <img
        src={recipe.img || placeholderImg}
        alt={recipe.title}
        className="w-full h-48 object-cover"
        onError={(e) => (e.target.src = placeholderImg)}
      />

      <div className="p-4">
        {/* TOP BAR: TITLE + FAVORITE */}
        <div className="flex justify-between items-start mb-3">
          <h4 className="text-xl font-bold text-white">{recipe.title}</h4>

          <button
            onClick={toggleFavorite}
            className={`text-2xl transition ${
              isFavorite ? "text-yellow-400" : "text-gray-500"
            }`}
          >
            ★
          </button>
        </div>

        {/* SOURCE LABEL */}
        {getSourceBadge()}

        {/* INGREDIENTS */}
        {recipe.ingredients_used?.length > 0 && (
          <div className="mb-4">
            <h5 className="text-yellow-400 font-semibold mb-1">
              Ingredients Used:
            </h5>
            <div className="flex flex-wrap gap-1">
              {recipe.ingredients_used.map((ing, i) => (
                <span
                  key={i}
                  className="bg-[#333] text-gray-300 text-xs px-2 py-1 rounded"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* DESCRIPTION */}
        {recipe.description && (
          <p className="text-gray-400 text-sm mb-3">{recipe.description}</p>
        )}

        {/* NUTRITION (optional) */}
        {recipe.nutrition && (
          <div className="mb-4 p-3 rounded border border-[#333] bg-[#111]">
            <h5 className="text-blue-400 font-semibold mb-2">Nutrition:</h5>

            <ul className="text-gray-300 text-sm space-y-1">
              {recipe.nutrition.calories && (
                <li>🔥 Calories: {recipe.nutrition.calories}</li>
              )}
              {recipe.nutrition.protein && (
                <li>💪 Protein: {recipe.nutrition.protein}</li>
              )}
              {recipe.nutrition.carbs && (
                <li>🍚 Carbs: {recipe.nutrition.carbs}</li>
              )}
              {recipe.nutrition.fat && <li>🥑 Fat: {recipe.nutrition.fat}</li>}
            </ul>
          </div>
        )}

        {/* STEPS */}
        <div className="mb-4">
          <h5 className="text-emerald-400 font-semibold mb-2">Steps:</h5>
          <ol className="text-gray-300 text-sm space-y-2">
            {recipe.steps?.length ? (
              recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-400 font-bold">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))
            ) : (
              <li className="text-gray-500">No steps available</li>
            )}
          </ol>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col gap-3 mt-4">
          {/* WATCH VIDEO */}
          {recipe.video && (
            <a
              href={recipe.video}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-red-600 hover:bg-red-500 text-white 
                         text-center py-2 rounded-lg font-semibold"
            >
              🎥 Watch Tutorial
            </a>
          )}

          {/* ORIGINAL SOURCE */}
          {recipe.source_url && (
            <a
              href={recipe.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-blue-600 hover:bg-blue-500 text-white 
                         text-center py-2 rounded-lg font-semibold"
            >
              🌐 View Original Recipe
            </a>
          )}

          {/* WHATSAPP SHARE */}
          <button
            onClick={shareWhatsApp}
            className="bg-green-600 hover:bg-green-500 text-white 
                       py-2 rounded-lg font-semibold"
          >
            📤 Share on WhatsApp
          </button>

          {/* PRINT */}
          <button
            onClick={printRecipe}
            className="bg-gray-600 hover:bg-gray-500 text-white 
                       py-2 rounded-lg font-semibold"
          >
            🖨 Print Recipe
          </button>
        </div>
      </div>
    </div>
  );
}
