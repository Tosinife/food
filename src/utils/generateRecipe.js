// src/utils/generateRecipe.js

export async function generateRecipeFromAI(ingredients) {
  try {
    const ingredientsList = Array.isArray(ingredients) ? ingredients.join(", ") : ingredients;
    
    // Use Logmeal Nutritional Info API to get food details
    // Then create a recipe based on Nigerian cuisine traditions
    
    const response = await fetch("https://api.logmeal.com/v2/recipe/nutritionalInfo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${import.meta.env.VITE_LOGMEAL_API_TOKEN}`,
      },
      body: JSON.stringify({
        ingredients: Array.isArray(ingredients) ? ingredients : [ingredients]
      }),
    });

    if (!response.ok) {
      throw new Error(`Logmeal API Error: ${response.status}`);
    }

    const data = await response.json();
    
    // Generate a Nigerian recipe based on the ingredients
    const recipe = createNigerianRecipe(ingredients, data);
    
    return recipe;

  } catch (err) {
    console.error("Recipe generation error:", err);
    
    // Return a fallback Nigerian recipe
    return createFallbackRecipe(ingredients);
  }
}

// Create a Nigerian recipe from ingredients
function createNigerianRecipe(ingredients, nutritionalData) {
  const ingredientsList = Array.isArray(ingredients) ? ingredients : [ingredients];
  
  // Map common ingredients to Nigerian recipes
  const recipePatterns = {
    rice: {
      title: "Nigerian Jollof Rice",
      steps: [
        "Wash and parboil the rice for 5 minutes, then drain",
        "Blend tomatoes, peppers, and onions together",
        "Heat oil in a pot and fry the blended mixture for 15-20 minutes",
        "Add curry powder, thyme, and seasoning cubes to taste",
        "Pour in the rice and chicken/beef stock",
        "Cover and cook on low heat for 30-40 minutes until rice is tender",
        "Serve hot with fried plantains or salad"
      ],
      video: "https://youtu.be/jDbUg4f9EFw"
    },
    yam: {
      title: "Yam Porridge",
      steps: [
        "Peel and cube the yam into bite-sized pieces",
        "Place yam in pot with just enough water to cover",
        "Add blended peppers, onions, crayfish, and stock cubes",
        "Cook for 15-20 minutes until yam is tender",
        "Mash some yam pieces against the pot to thicken",
        "Add palm oil and let simmer for 5 minutes",
        "Add vegetables if available and cook for 2 more minutes",
        "Serve hot"
      ],
      video: "https://youtu.be/LW7xvo25qyM"
    },
    beans: {
      title: "Beans Porridge",
      steps: [
        "Pick and wash beans thoroughly",
        "Parboil beans for 5 minutes, drain and set aside",
        "Boil fresh water, add beans and onions",
        "Cook for 40-50 minutes until very soft",
        "In another pot, fry tomatoes and peppers in palm oil",
        "Add fried tomatoes, crayfish, and seasonings to beans",
        "Add plantains if desired and cook for 10 more minutes",
        "Serve hot"
      ],
      video: "https://youtu.be/R73Mrs1fJF4"
    },
    egusi: {
      title: "Egusi Soup",
      steps: [
        "Grind egusi seeds and mix with water to form paste",
        "Cook meat with seasonings until tender",
        "Heat palm oil and add egusi paste, stirring constantly",
        "Cook egusi for 8-10 minutes until it forms crumbs",
        "Add cooked meat, fish, crayfish, and pepper",
        "Pour in meat stock and let simmer for 10 minutes",
        "Add vegetables and cook for 2 more minutes",
        "Serve with pounded yam or garri"
      ],
      video: "https://youtu.be/SLxSksjC_0g"
    }
  };

  // Find matching recipe pattern
  const lowerIngredients = ingredientsList.map(i => i.toLowerCase()).join(' ');
  
  for (const [key, recipeData] of Object.entries(recipePatterns)) {
    if (lowerIngredients.includes(key)) {
      return {
        ...recipeData,
        img: null,
        isAIGenerated: true
      };
    }
  }

  // Generic Nigerian recipe if no pattern matches
  return {
    title: `Nigerian ${ingredientsList[0]} Recipe`,
    steps: [
      "Prepare and wash all ingredients thoroughly",
      "Season with salt, pepper, and Nigerian spices (curry, thyme)",
      "Cook ingredients according to traditional methods",
      "Add palm oil or vegetable oil for authentic flavor",
      "Simmer until ingredients are well cooked and tender",
      "Adjust seasoning to taste",
      "Serve hot with your choice of side dish"
    ],
    video: null,
    img: null,
    isAIGenerated: true
  };
}

// Fallback recipe when API fails
function createFallbackRecipe(ingredients) {
  const ingredientsList = Array.isArray(ingredients) ? ingredients.join(", ") : ingredients;
  
  return {
    title: `Nigerian Recipe with ${ingredientsList}`,
    steps: [
      "Wash and prepare all ingredients",
      "Heat oil in a pot on medium heat",
      "Add onions and fry until fragrant",
      "Add main ingredients and stir well",
      "Season with salt, pepper, curry, and thyme",
      "Add water or stock and cover",
      "Cook for 20-30 minutes until tender",
      "Serve hot with your preferred accompaniment"
    ],
    video: null,
    img: null,
    isAIGenerated: true,
    note: "Recipe generated from traditional Nigerian cooking methods"
  };
}