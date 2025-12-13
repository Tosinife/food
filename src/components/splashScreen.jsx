import { motion } from "framer-motion";
import logo from "../assets/logo.jpg";

export default function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 bg-blue-600 flex items-center justify-center z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 2, delay: 1 }}
    >
      <motion.img
        src={logo}
        className="w-32 h-32 rounded-full shadow-2xl"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      />
    </motion.div>
  );
}