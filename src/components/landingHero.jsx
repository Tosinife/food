import { motion } from "framer-motion";
import heroPattern from "../assets/patterns/african_pattern_1.svg";

export default function LandingHero({ onStart }) {
  return (
    <div className="relative overflow-hidden bg-blue-500 pt-20 pb-32 rounded-b-3xl">
      <img
        src={heroPattern}
        className="absolute inset-0 w-full h-full opacity-5 object-cover"
      />

      <div className="relative text-center px-6">
        <motion.h1
          className="text-5xl font-extrabold text-white leading-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Discover Delicious Nigerian Meals  
        </motion.h1>

        <motion.p
          className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Snap your ingredients, or choose from our Nigerian food list, and get recipes instantly.
        </motion.p>

        <motion.button
          onClick={onStart}
          className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:bg-blue-400 transition"
          whileTap={{ scale: 0.95 }}
        >
          🌶️ Start Cooking
        </motion.button>
      </div>
    </div>
  );
}