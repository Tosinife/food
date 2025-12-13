// ========== RecipeCard.jsx ==========
export function RecipeCard({ recipe }) {
  const placeholderImg = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800";
  
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-blue-200 
                    hover:shadow-xl transition-all">
      <img 
        src={recipe.img || placeholderImg} 
        alt={recipe.title}
        className="w-full h-48 object-cover" 
        onError={(e) => e.target.src = placeholderImg}
      />

      <div className="p-5">
        <h4 className="text-2xl font-bold text-blue-900 mb-3">{recipe.title}</h4>

        {recipe.isAIGenerated && (
          <div className="mb-4 bg-blue-50 border-2 border-blue-600 rounded-lg px-3 py-2">
            <p className="text-blue-700 text-sm font-semibold">✨ AI Generated Recipe</p>
          </div>
        )}

        <div className="mb-4">
          <h5 className="text-blue-700 font-bold mb-3 text-lg">📋 Steps:</h5>
          <ol className="text-gray-700 text-sm space-y-2">
            {recipe.steps?.map((step, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-blue-600 font-bold min-w-[20px]">{i + 1}.</span>
                <span>{step}</span>
              </li>
            )) || <li className="text-gray-500">No steps available</li>}
          </ol>
        </div>

        {recipe.video && (
          <a
            href={recipe.video}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-blue-600 hover:bg-blue-700 text-white text-center 
                       py-3 rounded-xl transition font-bold shadow-lg"
          >
            🎥 Watch Cooking Video
          </a>
        )}
      </div>
    </div>
  );
}