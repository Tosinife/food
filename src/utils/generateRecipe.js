export async function generateRecipeFromAI(ingredients) {
  try {
    const ingredientsList = Array.isArray(ingredients) ? ingredients.join(", ") : ingredients;
    
    console.log("🤖 Generating recipe with Claude AI for:", ingredientsList);

    // Use Claude API instead of OpenAI for better Nigerian recipe generation
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1500,
        messages: [
          {
            role: "user",
            content: `You are a Nigerian cuisine expert. Generate ONE authentic Nigerian recipe using these ingredients: ${ingredientsList}.

IMPORTANT RULES:
1. The recipe MUST be a real, authentic Nigerian dish
2. The recipe MUST primarily use the ingredients provided: ${ingredientsList}
3. You can add common Nigerian staples (salt, onions, etc.) but focus on the given ingredients
4. Provide 5-8 detailed cooking steps
5. DO NOT make up fake meals
6. DO NOT repeat the same generic steps

Return ONLY valid JSON with NO markdown, NO backticks, NO extra text:
{
  "title": "Exact Nigerian Dish Name",
  "description": "One sentence about this dish and which ingredients it uses",
  "steps": ["Detailed step 1", "Detailed step 2", "Detailed step 3", "Detailed step 4", "Detailed step 5"],
  "ingredients_used": ["ingredient1", "ingredient2"],
  "video": null
}`
          }
        ]
      })
    });

    if (!response.ok) {
      console.error("❌ Claude API Error:", response.status);
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ Claude API Response:", data);

    const textResponse = data.content
      .filter(item => item.type === "text")
      .map(item => item.text)
      .join("");

    console.log("📝 Extracted text:", textResponse);

    // Clean and parse JSON
    const cleanJson = textResponse.replace(/```json|```/g, "").trim();
    const recipe = JSON.parse(cleanJson);

    console.log("✨ Parsed recipe:", recipe);

    // Validate the recipe structure
    if (!recipe || !recipe.title || !recipe.steps || !Array.isArray(recipe.steps)) {
      throw new Error("Invalid recipe structure from AI");
    }

    // Add metadata
    return {
      ...recipe,
      img: null,
      isAIGenerated: true,
      searchedIngredients: Array.isArray(ingredients) ? ingredients : [ingredients]
    };

  } catch (err) {
    console.error("❌ Recipe AI generation error:", err);
    
    // Return null instead of a fake fallback recipe
    // This way the calling function can handle the error properly
    return null;
  }
}