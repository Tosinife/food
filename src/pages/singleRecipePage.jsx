// ========== SingleRecipePage.jsx ==========
import { ArrowLeft } from "lucide-react";
import {RecipeCard} from "../components/recipeCard.jsx";

export function SingleRecipePage({ recipe, onBack }) {
  return (
    <div className="min-h-screen bg-white p-6">

      <button
        onClick={onBack}
        className="p-3 mb-6 bg-blue-50 border-2 border-blue-200 rounded-full 
                   hover:bg-blue-100 transition-all shadow-sm"
      >
        <ArrowLeft className="text-blue-600 w-5 h-5" />
      </button>

      <RecipeCard recipe={recipe} />

    </div>
  );
}
