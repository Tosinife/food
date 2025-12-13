import { useRef, useState } from "react";

export default function IngredientScanner({ onIngredientsDetected }) {
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Process image and send to backend
  const processImage = async (file) => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append('image', file);

      console.log('Sending image to backend...');

      const response = await fetch('https://img-detection.onrender.com/detect-ingredients', {
        method: 'POST',
        body: formData,
        mode: 'cors' // Enable CORS
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Backend error:', errorText);
        throw new Error(`Backend error: ${response.status}`);
      }

      const data = await response.json();
      console.log('Backend response:', data);

      // Extract ingredients from LogMeal response
      const ingredients = extractIngredientsFromResponse(data);
      
      if (ingredients.length === 0) {
        setError("No ingredients detected. Please try a clearer image.");
      } else {
        console.log('Detected ingredients:', ingredients);
        onIngredientsDetected(ingredients);
      }
    } catch (err) {
      console.error('Error detecting ingredients:', err);
      
      // More helpful error messages
      if (err.message.includes('Failed to fetch')) {
        setError("Cannot connect to backend. Make sure your server is running on http://localhost:3000");
      } else {
        setError(`Detection failed: ${err.message}`);
      }
      
      onIngredientsDetected([]);
    } finally {
      setLoading(false);
    }
  };

  // Extract ingredients from LogMeal API response
  const extractIngredientsFromResponse = (data) => {
    const ingredients = new Set();
    
    // Extract from foodFamily (main categories)
    if (data.foodFamily && Array.isArray(data.foodFamily)) {
      data.foodFamily.forEach(item => {
        if (item.name) {
          ingredients.add(item.name);
        }
      });
    }

    // Extract from foodType (specific items)
    if (data.foodType && Array.isArray(data.foodType)) {
      data.foodType.forEach(item => {
        if (item.name) {
          ingredients.add(item.name);
        }
      });
    }

    // Extract from segmentation results
    if (data.segmentation_results && Array.isArray(data.segmentation_results)) {
      data.segmentation_results.forEach(segment => {
        if (segment.recognition_results && Array.isArray(segment.recognition_results)) {
          segment.recognition_results.forEach(result => {
            if (result.name) {
              ingredients.add(result.name);
            }
          });
        }
      });
    }

    return Array.from(ingredients);
  };

  // File upload handler
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('File selected:', file.name, file.size, 'bytes');
      processImage(file);
    }
  };

  return (
    <div className="bg-white p-5 rounded-lg border-2 border-blue-200 shadow-lg">
      <p className="mb-3 text-sm text-gray-600">Upload ingredient photo:</p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={loading}
      />

      <button
        onClick={() => inputRef.current.click()}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Detecting Ingredients..." : "📤 Upload Ingredient Image"}
      </button>

      {error && (
        <div className="mt-3 bg-red-50 border border-red-300 rounded-lg p-3">
          <p className="text-red-700 text-sm font-medium">❌ {error}</p>
          <p className="text-red-600 text-xs mt-1">
            Make sure your backend is running: <code className="bg-red-100 px-1 rounded">node server.js</code>
          </p>
        </div>
      )}

      {loading && (
        <div className="mt-3 flex items-center justify-center">
          <div className="animate-spin h-8 w-8 border-b-2 border-blue-600 rounded-full"></div>
        </div>
      )}
    </div>
  );
}

IngredientScanner.processImage = () => {};