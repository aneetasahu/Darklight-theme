import React from "react";
import { motion } from "framer-motion";

const Card = ({ title }) => (
  <motion.div
    className="card"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.3 }}
  >
    <h2>{title}</h2>
    <p>Animated using Framer Motion!</p>
  </motion.div>
);

export default Card;
