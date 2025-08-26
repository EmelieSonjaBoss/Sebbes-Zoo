import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchAnimalById, type AnimalDetail } from "../services/animals";
import { useFeeding } from "../contexts/FeedingContext";

export default function AnimalDetailPage() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<AnimalDetail | null>(null);
  const { getHungerStatus, feedAnimal, feedingState } = useFeeding();

  useEffect(() => {
    if (!id) return;
    fetchAnimalById(id).then(setAnimal);
  }, [id]);

  if (!animal) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  const hungerStatus = getHungerStatus(animal.id);
  const canFeed = hungerStatus === "hungry";
  const lastFed = feedingState[animal.id];

  const handleFeed = () => {
    if (canFeed) {
      feedAnimal(animal.id);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <Link
        to="/animals"
        className="mb-6 px-4 py-2 rounded-lg bg-white/70 border border-zoo-turquoise/40 text-zoo-accent hover:bg-white transition"
      >
        ← Tillbaka till djurlistan
      </Link>
      <div className="rounded-2xl bg-white/70 backdrop-blur border border-zoo-turquoise/40 shadow-md p-8 flex flex-col items-center w-full max-w-2xl">
        <img
          src={animal.imageUrl}
          alt={animal.name}
          width={200}
          height={200}
          className="rounded-full border-4 border-zoo-turquoise/60 mb-6 object-cover aspect-square bg-white"
          onError={e => {
            (e.currentTarget as HTMLImageElement).src = "/fallback-image.jpg";
          }}
        />
        <h2 className="text-4xl font-bold text-zoo-accent mb-4">{animal.name}</h2>
        <p className="text-lg text-zoo-accent/90 text-center mb-6">{animal.longDescription}</p>
        
        {/* Feeding Section */}
        <div className="w-full text-center">
          <button
            onClick={handleFeed}
            disabled={!canFeed}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              canFeed
                ? "bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {canFeed ? "🍽️ Mata djuret" : "🍽️ Redan mätt"}
          </button>
          
          {lastFed && (
            <p className="text-sm text-zoo-accent/70 mt-2">
              Senast matad: {new Date(lastFed).toLocaleString('sv-SE')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
} 