import { recipes } from "../data/recipeDB";

export default function FoodGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
      {recipes.map((rec, i) => (
        <div
          key={i}
          className="rounded-xl overflow-hidden shadow-md bg-white"
        >
          <img
            src={rec.img}
            className="h-32 w-full object-cover"
          />
          <div className="p-3">
            <h3 className="font-bold text-[#0A8A43]">{rec.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
