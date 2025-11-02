import React from "react";
import { motion } from "framer-motion";

const ThemeToggle = ({ theme, toggleTheme }) => (
  <motion.button
    className="theme-toggle"
    onClick={toggleTheme}
    whileTap={{ scale: 0.9 }}
    whileHover={{ scale: 1.1 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    {theme === "light" ? "🌙 Dark" : "🌞 Light"}
  </motion.button>
);

export default ThemeToggle;
