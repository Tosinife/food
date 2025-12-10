import { recipeDB } from "../data/recipeDB";
import RecipeCard from "./recipeCard.jsx";


export default function RecipeList({ ingredients }) {
  if (!ingredients.length) return null;

  const mealScore = {}; // key = meal, value = number of matched ingredients

  ingredients.forEach((ing) => {
    if (recipeDB[ing]) {
      recipeDB[ing].forEach((meal) => {
        mealScore[meal] = (mealScore[meal] || 0) + 1;
      });
    }
  });

  // Sort meals by highest matches
  const meals = Object.entries(mealScore)
    .sort((a, b) => b[1] - a[1])
    .map(([meal]) => meal);

  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-3">🍽 Recipes You Can Cook:</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {meals.map((meal, i) => (
          <RecipeCard key={i} meal={meal} />
        ))}
      </div>
    </div>
  );
}