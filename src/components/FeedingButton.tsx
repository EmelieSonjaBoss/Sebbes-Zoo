/**
 * Feeding Button Component
 * 
 * A specialized button component for feeding animals throughout the application.
 * Shows different states based on whether the animal can be fed or not.
 * 
 * Features:
 * - Dynamic appearance based on feeding availability
 * - Bucket icon when feeding is possible, timer icon when not
 * - Hover effects with rotation and scale animations
 * - Prevents navigation when clicked (stops event propagation)
 * - Tooltip showing feeding status
 * - Consistent styling with other game buttons
 * 
 * States:
 * - Available: Yellow background with bucket icon, can be clicked
 * - Unavailable: Gray background with timer icon, disabled
 */

import { useFeeding } from "../contexts/FeedingContext";
import { playSound } from "../utils/playSound";

type FeedingButtonProps = {
  animalId: number;
  animalName: string;
  className?: string;
};

export default function FeedingButton({ animalId, animalName, className = "" }: FeedingButtonProps) {
  const { feedAnimal, canFeed } = useFeeding();

  /**
   * Handles the feeding action when the button is clicked
   * Prevents navigation and event bubbling to avoid conflicts
   */
  const handleFeed = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the feed button
    e.stopPropagation(); // Prevent event bubbling

    playSound("./eating.mp3", 0.5);

    feedAnimal(animalId);
  };

  const animalCanFeed = canFeed(animalId);

  return (
    <button
      onClick={handleFeed}
      disabled={!animalCanFeed}
      className={`
        p-3 rounded-full shadow-lg transition-all transform hover:scale-110
        ${animalCanFeed 
          ? 'bg-zoo-yellow text-white hover:bg-zoo-orange/80 hover:shadow-xl hover:rotate-12' 
          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }
        ${className}
      `}
      title={animalCanFeed ? `Mata ${animalName}` : `${animalName} är inte hungrig än`}
    >
      {animalCanFeed ? (
        <span className="text-xl">🪣</span>
      ) : (
        <span className="text-xl">⏰</span>
      )}
    </button>
  );
} 