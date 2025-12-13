// ScannerPage.jsx
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Camera } from "lucide-react";
import IngredientScanner from "../components/ingredientScanner.jsx";
import { SuggestedRecipes } from "../data/recipeDB.js";

export default function ScannerPage({ onBack, onGenerateRecipes }) {
  const [detectedIngredients, setDetectedIngredients] = useState([]);
  const [loadingRecipes, setLoadingRecipes] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const scannerRef = useRef(null); // Ref to IngredientScanner

  // Open camera safely
  const openCamera = async () => {
    stopCamera(); // Stop previous streams
    setShowCamera(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;

      if (!videoRef.current) return;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    } catch (err) {
      alert("Camera error or permission denied.");
      setShowCamera(false);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => stopCamera();
  }, []);

  // Capture image from video and send to IngredientScanner
  const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      alert("Video not ready yet.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) {
        alert("Failed to capture image.");
        return;
      }

      const file = new File([blob], "camera.jpg", { type: "image/jpeg" });

      // Use ref to send file to IngredientScanner
      scannerRef.current?.handleFileChange?.({ target: { files: [file] } });

      stopCamera();
      setShowCamera(false);
    }, "image/jpeg", 0.9);
  };

  const handleIngredientsDetected = (ingredients) => {
    setDetectedIngredients(ingredients);
  };

const handleGenerateRecipe = async () => {
  if (!detectedIngredients.length) return;

  setLoadingRecipes(true);

  try {
    console.log("Detected ingredients:", detectedIngredients);

    // Find all recipes that match at least one detected ingredient
    const matchedRecipes = SuggestedRecipes.filter((recipe) => {
      const allSteps = recipe.steps.join(" ").toLowerCase();
      return detectedIngredients.some((ing) =>
        allSteps.includes(ing.toLowerCase())
      );
    });

    if (!matchedRecipes.length) {
      console.log("No recipes found for these ingredients.");
    } else {
      console.log("Matched recipes:", matchedRecipes.map(r => r.title));
    }

    // Pass the full recipe objects instead of just steps
    onGenerateRecipes(matchedRecipes, detectedIngredients);
  } catch (err) {
    console.error(err);
    alert("Failed to generate recipe.");
  } finally {
    setLoadingRecipes(false);
  }
};

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-3 bg-blue-50 border-2 border-blue-200 rounded-full hover:bg-blue-100 transition-all shadow-sm"
        >
          <ArrowLeft className="text-blue-600 w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-blue-900">Scan Ingredients</h1>
      </div>

      {/* Camera Button */}
      <button
        onClick={openCamera}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl mb-6 flex justify-center items-center gap-2 font-semibold shadow-lg transition-all transform hover:scale-[1.02]"
      >
        <Camera className="w-6 h-6" /> Take Photo
      </button>

      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center z-50">
          <video
            ref={videoRef}
            className="w-full max-w-md rounded-xl shadow-2xl object-cover"
            autoPlay
          />

          <button
            onClick={captureImage}
            className="mt-6 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold"
          >
            📸 Capture Photo
          </button>

          <button
            onClick={() => { stopCamera(); setShowCamera(false); }}
            className="mt-4 text-white underline hover:text-blue-200 transition-colors"
          >
            Cancel
          </button>

          <canvas ref={canvasRef} style={{ display: "none" }} />
        </div>
      )}

      {/* Ingredient Scanner Component */}
      <IngredientScanner ref={scannerRef} onIngredientsDetected={handleIngredientsDetected} />

      {/* Detected Ingredients */}
      {detectedIngredients.length > 0 && (
        <div className="mt-6 bg-blue-50 p-5 rounded-xl border-2 border-blue-300 shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-blue-900 flex items-center gap-2">
            ✨ Detected Ingredients
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {detectedIngredients.map((ing, idx) => (
              <span key={ing + idx} className="bg-white border-2 border-blue-600 text-blue-700 px-4 py-2 rounded-full font-medium shadow-sm">
                {ing}
              </span>
            ))}
          </div>

          <button
            onClick={handleGenerateRecipe}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold shadow-lg transition-all transform hover:scale-[1.02]"
          >
            🍳 Generate Recipe
          </button>
        </div>
      )}

      {/* Loading State */}
      {loadingRecipes && (
        <div className="mt-10 text-center bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
          <div className="animate-spin h-16 w-16 border-b-4 border-blue-600 rounded-full mx-auto"></div>
          <p className="mt-4 text-blue-700 font-semibold text-lg">Generating recipe...</p>
        </div>
      )}
    </div>
  );
}
