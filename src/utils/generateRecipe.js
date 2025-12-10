export async function generateRecipeFromAI(ingredients) {
  try {
    const ingredientsList = Array.isArray(ingredients) ? ingredients.join(", ") : ingredients;
    
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a Nigerian cuisine expert. Generate authentic Nigerian recipes."
          },
          {
            role: "user",
            content: `Generate a Nigerian recipe using these ingredients: ${ingredientsList}.
            
Return ONLY valid JSON (no markdown, no extra text) with this exact structure:
{
  "title": "Recipe Name",
  "steps": ["step 1", "step 2", "step 3"],
  "video": "https://youtube.com/watch?v=...",
  "img": "https://image-url.com/image.jpg"
}

IMPORTANT: 
- Find a real YouTube video link for this Nigerian recipe
- Find a real image URL for this dish
- Provide at least 5 detailed cooking steps
- Make it authentic Nigerian cuisine`
          }
        ],
        temperature: 0.7,
        max_tokens: 800
      }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content?.trim();

    if (!text) {
      throw new Error("Empty response from AI");
    }

    // Remove markdown code blocks if present
    const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const recipe = JSON.parse(cleanedText);

    // Validate the recipe structure
    if (!recipe.title || !recipe.steps || !Array.isArray(recipe.steps)) {
      throw new Error("Invalid recipe structure");
    }

    return recipe;

  } catch (err) {
    console.error("Recipe AI generation error:", err);
    
    // Return a fallback recipe
    return {
      title: `Recipe with ${Array.isArray(ingredients) ? ingredients.join(", ") : ingredients}`,
      steps: [
        "Prepare all ingredients",
        "Cook according to traditional Nigerian methods",
        "Season to taste",
        "Serve hot"
      ],
      video: null,
      img: null,
      isAIGenerated: true,
      aiError: err.message
    };
  }
}
