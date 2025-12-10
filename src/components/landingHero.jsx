import { motion } from "framer-motion";
import heroPattern from "../assets/patterns/african_pattern_1.svg";

export default function LandingHero({ onStart }) {
  return (
    <div
      className="relative overflow-hidden bg-[#FAF8F3] pt-20 pb-32 rounded-b-3xl"
    >
      <img
        src={heroPattern}
        className="absolute inset-0 w-full h-full opacity-10 object-cover"
      />

      <div className="relative text-center px-6">
        <motion.h1
          className="text-5xl font-extrabold text-[#0A8A43] leading-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Discover Delicious Nigerian Meals  
        </motion.h1>

        <motion.p
          className="text-lg text-[#3A2F2A] mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Snap your ingredients, or choose from our Nigerian food list, and get recipes instantly.
        </motion.p>

        <motion.button
          onClick={onStart}
          className="mt-8 bg-linear-to-r from-[#0A8A43] to-[#0CBF55] text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 transition"
          whileTap={{ scale: 0.9 }}
        >
          🌶️ Start Cooking
        </motion.button>
      </div>
    </div>
  );
}
