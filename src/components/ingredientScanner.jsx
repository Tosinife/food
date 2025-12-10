import { useState, useRef } from "react";

export default function IngredientScanner({ onIngredientsDetected }) {
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState([]);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const fileInputRef = useRef();

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setIngredients([]);
    setError("");

    const preview = URL.createObjectURL(file);
    setImagePreview(preview);

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
      });

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "You are an expert at identifying food ingredients. List ALL ingredients visible in the image, separated by commas. Be specific and thorough."
            },
            {
              role: "user",
              content: [
                { 
                  type: "text", 
                  text: "List all food ingredients visible in this image. Return only ingredient names separated by commas." 
                },
                {
                  type: "image_url",
                  image_url: {
                    url: base64
                  }
                }
              ]
            }
          ],
          max_tokens: 100
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const detected = data.choices[0].message.content.trim();
      const ingredientList = detected.split(',').map(i => i.trim()).filter(i => i.length > 0);
      
      setIngredients(ingredientList);
      
      if (onIngredientsDetected) {
        onIngredientsDetected(ingredientList);
      }
    } catch (err) {
      console.error("SCAN ERROR:", err);
      setError(err.message || "Failed to scan image. Check your API key or network.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1a1a1a] p-6 rounded-xl shadow-md max-w-xl mx-auto">
      <h3 className="text-xl font-semibold mb-4 text-white">
        📸 Scan Your Ingredients
      </h3>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="mb-4 text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg 
                   file:border-0 file:bg-emerald-600 file:text-white 
                   file:cursor-pointer hover:file:bg-emerald-500"
        onChange={handleImageUpload}
      />

      {imagePreview && (
        <img 
          src={imagePreview} 
          alt="Preview" 
          className="w-full rounded-lg mb-4 max-h-64 object-cover" 
        />
      )}

      {loading && (
        <div className="text-emerald-400 text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400 mx-auto"></div>
          <p className="mt-2">Scanning ingredients...</p>
        </div>
      )}

      {ingredients.length > 0 && !loading && (
        <div className="bg-emerald-900/30 border border-emerald-600 rounded-lg p-4">
          <p className="text-lg font-medium text-white mb-2">
            ✅ Detected Ingredients:
          </p>
          <div className="flex flex-wrap gap-2">
            {ingredients.map((ing, idx) => (
              <span key={idx} className="bg-emerald-600 px-3 py-1 rounded-full text-sm">
                {ing}
              </span>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-900/30 border border-red-600 rounded-lg p-4">
          <p className="text-red-400 font-medium text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
