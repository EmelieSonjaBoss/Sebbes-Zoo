import { useFeeding } from "../contexts/FeedingContext";

type FeedingButtonProps = {
  animalId: number;
  animalName: string;
  className?: string;
};

export default function FeedingButton({ animalId, animalName, className = "" }: FeedingButtonProps) {
  const { feedAnimal, canFeed } = useFeeding();

  const handleFeed = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the feed button
    e.stopPropagation(); // Prevent event bubbling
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