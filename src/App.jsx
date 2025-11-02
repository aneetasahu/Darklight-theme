
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./Components/ThemeToggle";
import Card from "./Components/Card";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("light");

  // Toggle and store theme preference
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <motion.div
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      <AnimatePresence>
        <motion.h1
          key={theme}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {theme === "light" ? "Light Mode 🌞" : "Dark Mode 🌙"}
        </motion.h1>
      </AnimatePresence>

      <div className="card-container">
        <Card title="My Portfolio Project" />
        <Card title="Another Example" />
      </div>
    </motion.div>
  );
}

export default App;
