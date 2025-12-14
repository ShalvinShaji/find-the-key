import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Square = ({ id, isDisabled, isFound, showKey, onClick, gameState, showId }) => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    if (isDisabled || gameState === 'WON' || gameState === 'LOST') return;
    setClicked(true);
    onClick();
    
    // Reset clicked state after animation if needed, but for now kept simple
    setTimeout(() => setClicked(false), 500);
  };

  // Base styles
  let bgClass = "bg-neutral-100 hover:bg-neutral-200";
  let borderClass = "border-neutral-800";
  let cursorClass = "cursor-pointer";
  let content = null;

  if (isDisabled) {
    bgClass = "bg-neutral-800 opacity-80"; // Darker, disabled look
    borderClass = "border-neutral-900";
    cursorClass = "cursor-not-allowed";
  } else if (isFound) {
    bgClass = "bg-amber-400"; // Gold/Green for win
    borderClass = "border-amber-600";
    content = "🔑";
  } else if (showKey) {
    // Revealed at end (lost)
    bgClass = "bg-green-200";
    content = "🔑";
  }

  // Flash red on wrong click handled via animation prop mostly, 
  // but we can add a class if we want persistent red. 
  // The requirements say "briefly flashes red". 
  // We can use framer-motion for that.

  return (
    <motion.div
      whileTap={!isDisabled && gameState === 'PLAYING' ? { scale: 0.95 } : {}}
      animate={clicked && !isFound && !isDisabled ? { backgroundColor: ["#fca5a5", "#f5f5f5"] } : {}} // Flash red
      className={`
        w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12
        border ${borderClass} 
        ${bgClass} ${cursorClass}
        flex items-center justify-center
        text-[10px] sm:text-xs md:text-sm font-medium text-neutral-400 select-none
        transition-colors duration-200
      `}
      onClick={handleClick}
    >
      {content || id}
    </motion.div>
  );
};

export default Square;
