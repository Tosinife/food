// ========== LandingPage.jsx ==========
import LandingHero from "../components/landingHero.jsx";
import {FoodGrid }from "../components/foodGrid.jsx";

export function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen bg-white">
      <LandingHero onStart={onStart} />

      <h2 className="text-3xl font-bold text-blue-900 px-6 mt-10">
        Popular Nigerian Dishes
      </h2>

      <FoodGrid />
    </div>
  );
}