import React from "react";
import { motion } from "motion/react";

interface MascotProps {
  className?: string;
}

export default function Mascot({ className }: MascotProps) {
  return (
    <motion.div
      initial={{ y: 0, rotate: -5 }}
      animate={{ 
        y: [0, -20, 0],
        rotate: [-5, 5, -5]
      }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
      className={`relative z-50 pt-28 pb-8 px-6 ${className}`}
    >
      <div className="relative group max-w-full">
        <img
          src="/Logo%20bigplay.png"
          alt="Mascote Big Play Park"
          className="w-full h-auto drop-shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  );
}
