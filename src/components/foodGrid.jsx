// ========== FoodGrid.jsx ==========
import { recipes } from "../data/recipeDB";

export function FoodGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
      {recipes.map((rec, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden shadow-lg bg-white border-2 border-blue-200 
                     hover:border-blue-600 transition-all hover:shadow-xl"
        >
          <img
            src={rec.img}
            className="h-32 w-full object-cover"
            alt={rec.title}
          />
          <div className="p-3">
            <h3 className="font-bold text-blue-900">{rec.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
