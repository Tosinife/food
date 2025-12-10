import LandingHero from "../components/landingHero.jsx";
import FoodGrid from "../components/foodGrid.jsx";

export default function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <LandingHero onStart={onStart} />

      <h2 className="text-2xl font-bold text-[#3A2F2A] px-6 mt-10">
        Popular Nigerian Dishes
      </h2>

      <FoodGrid />
    </div>
  );
}
