/**
 * Cleaning Button Component
 * 
 * A specialized button component for cleaning animal enclosures throughout the application.
 * Shows different states based on whether the enclosure can be cleaned or not.
 * 
 * Features:
 * - Dynamic appearance based on cleaning availability
 * - Broom icon when cleaning is possible, sparkle icon when not
 * - Hover effects with rotation and scale animations
 * - Prevents navigation when clicked (stops event propagation)
 * - Tooltip showing cleaning status
 * - Consistent styling with other game buttons
 * 
 * States:
 * - Available: Turquoise background with broom icon, can be clicked
 * - Unavailable: Gray background with sparkle icon, disabled
 */

import { useCleaning } from "../contexts/CleaningContext";
import { playSound } from "../utils/playSound";

type CleaningButtonProps = {
  animalId: number;
  animalName: string;
  className?: string;
};

export default function CleaningButton({ animalId, animalName, className = "" }: CleaningButtonProps) {
  const { cleanEnclosure, canClean } = useCleaning();

  /**
   * Handles the cleaning action when the button is clicked
   * Prevents navigation and event bubbling to avoid conflicts
   */
  const handleClean = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the clean button
    e.stopPropagation(); // Prevent event bubbling
    
    playSound("./broom-sweep.mp3", 0.5);
    cleanEnclosure(animalId);
  };

  const animalCanClean = canClean(animalId);

  return (
    <button
      onClick={handleClean}
      disabled={!animalCanClean}
      className={`
        p-3 rounded-full shadow-lg transition-all transform hover:scale-110
        ${animalCanClean 
          ? 'bg-zoo-turquoise text-white hover:bg-zoo-turquoise/80 hover:shadow-xl hover:rotate-12' 
          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }
        ${className}
      `}
      title={animalCanClean ? `Städa ${animalName}s inhägnad` : `${animalName}s inhägnad är fortfarande ren`}
    >
      {animalCanClean ? (
        <span className="text-xl">🧹</span>
      ) : (
        <span className="text-xl">✨</span>
      )}
    </button>
  );
} 