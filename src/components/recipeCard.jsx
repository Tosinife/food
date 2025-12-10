export default function RecipeCard({ recipe }) {
  const placeholderImg = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800";
  
  return (
    <div className="bg-[#1a1a1a] rounded-lg shadow-md overflow-hidden border border-[#333]">
      <img 
        src={recipe.img || placeholderImg} 
        alt={recipe.title}
        className="w-full h-48 object-cover" 
        onError={(e) => e.target.src = placeholderImg}
      />

      <div className="p-4">
        <h4 className="text-xl font-bold text-white mb-3">{recipe.title}</h4>

        {recipe.isAIGenerated && (
          <div className="mb-3 bg-blue-900/30 border border-blue-500 rounded px-2 py-1">
            <p className="text-blue-300 text-xs">✨ AI Generated Recipe</p>
          </div>
        )}

        <div className="mb-4">
          <h5 className="text-emerald-400 font-semibold mb-2">Steps:</h5>
          <ol className="text-gray-300 text-sm space-y-2">
            {recipe.steps?.map((step, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-emerald-400 font-bold">{i + 1}.</span>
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
            className="block bg-red-600 hover:bg-red-500 text-white text-center 
                       py-2 rounded-lg transition font-semibold"
          >
            🎥 Watch Cooking Video
          </a>
        )}
      </div>
    </div>
  );
}