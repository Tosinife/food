import { useState } from "react";
import IngredientScanner from "./ingredientScanner.jsx";

// Sample food images - FIXED: All strings now, no JSX elements
const foodImages = [
  "https://images.unsplash.com/photo-1604908177524-d053e1ef7d7b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1617196031812-42b151aa4d60?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
  "/IMG-20251208-WA0009.jpg",
  "/IMG-20251208-WA0010.jpg",
  "/IMG-20251208-WA0011.jpg",
  "/IMG-20251208-WA0012.jpg",
  "/IMG-20251208-WA0013.jpg",
  "/IMG-20251208-WA0014.jpg",
  "/IMG-20251208-WA0015.jpg",
  "/IMG-20251208-WA0016.jpg",
];

export default function Home() {
  const [showScanner, setShowScanner] = useState(false);

  return (
    <div className="p-4 max-w-5xl mx-auto">
      {!showScanner && (
        <>
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100">
            Discover Delicious Recipes!
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {foodImages.map((img, i) => (
              <div key={i} className="overflow-hidden rounded shadow-lg">
                <img src={img} alt="Food" className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowScanner(true)}
              className="bg-orange-400 text-white px-6 py-3 rounded-lg text-lg hover:bg-orange-500 transition-colors"
            >
              Help me find what I can cook
            </button>
          </div>
        </>
      )}

      {showScanner && <IngredientScanner />}
    </div>
  );
}