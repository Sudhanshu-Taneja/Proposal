import { motion } from "framer-motion";

// Reusable playful button: gradient, wobble on hover, pulse.
export default function FunkyButton({ children, onClick, style }) {
  return (
    <motion.button
      className="funky-btn"
      onClick={onClick}
      style={style}
      whileHover={{ scale: 1.08, rotate: [0, -3, 3, -2, 0] }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.button>
  );
}
