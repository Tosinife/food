import { fetchYoutubeVideo } from "./fetchYoutubeVideo";

const SPOONACULAR_KEY = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;

/* -----------------------------------------------------
   1️⃣ Spoonacular Fetch
----------------------------------------------------- */
export async function fetchSpoonacularRecipes(ingredients, number = 5) {
  try {
    if (!SPOONACULAR_KEY) {
      console.warn("❗ Missing Spoonacular API key");
      return [];
    }

    const searchUrl = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients.join(
      ","
    )}&number=${number}&apiKey=${SPOONACULAR_KEY}`;

    const res = await fetch(searchUrl);
    if (!res.ok) throw new Error("Spoonacular search failed");

    const data = await res.json();
    const results = [];

    for (const recipe of data) {
      /* ---------------- STEP INSTRUCTIONS ---------------- */
      let steps = ["Steps unavailable."];
      try {
        const stepsUrl = `https://api.spoonacular.com/recipes/${recipe.id}/analyzedInstructions?apiKey=${SPOONACULAR_KEY}`;
        const stepsRes = await fetch(stepsUrl);
        const stepsData = await stepsRes.json();

        steps =
          stepsData?.[0]?.steps?.map((s) => s.step) ||
          ["Full instructions unavailable."];
      } catch {}

      /* ---------------- NUTRITION ---------------- */
      let nutrition = {
        calories: null,
        carbs: null,
        fat: null,
        protein: null,
      };

      try {
        const nUrl = `https://api.spoonacular.com/recipes/${recipe.id}/nutritionWidget.json?apiKey=${SPOONACULAR_KEY}`;
        const nRes = await fetch(nUrl);

        let nData = {};
        try {
          nData = await nRes.json();
        } catch {}

        nutrition = {
          calories: nData.calories || null,
          carbs: nData.carbs || null,
          fat: nData.fat || null,
          protein: nData.protein || null,
        };
      } catch {}

      /* ---------------- YOUTUBE ---------------- */
      let video = null;
      try {
        video = await fetchYoutubeVideo(recipe.title);
      } catch {}

      results.push({
        title: recipe.title,
        img: recipe.image,
        ingredients_used: recipe.usedIngredients.map((i) => i.name),
        steps,
        video,
        nutrition,
        source: "Spoonacular",
      });
    }

    return results;
  } catch (err) {
    console.error("❌ Spoonacular Error:", err);
    return [];
  }
}

/* -----------------------------------------------------
   2️⃣ AI Fallback
----------------------------------------------------- */
export async function generateAIRecipe(ingredients) {
  return {
    title: `Recipe with ${ingredients.join(", ")}`,
    img: null,
    steps: [
      "Prepare ingredients",
      "Cook using Nigerian method",
      "Season and serve",
    ],
    video: null,
    nutrition: null,
    ingredients_used: ingredients,
    source: "AI",
  };
}

/* -----------------------------------------------------
   3️⃣ Hybrid Fetch
----------------------------------------------------- */
export async function fetchHybridRecipes(ingredients, number = 5) {
  let all = [];

  const real = await fetchSpoonacularRecipes(ingredients, number);
  all = [...all, ...real];

  if (all.length < 2) {
    all.push(await generateAIRecipe(ingredients));
  }

  return all;
}
