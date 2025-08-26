import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAnimals, type AnimalListItem } from "../services/animals";
import { useFeeding } from "../contexts/FeedingContext";
import HungerBadge from "../components/HungerBadge";
import FeedingButton from "../components/FeedingButton";

export default function AnimalsPage() {
  const [animals, setAnimals] = useState<AnimalListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { getHungerStatus } = useFeeding();

  useEffect(() => {
    fetchAnimals()
      .then(data => setAnimals(data))
      .finally(() => setLoading(false));
  }, []);

  const getBorderColor = (status: "fed" | "soon" | "hungry") => {
    switch (status) {
      case "fed": return "border-green-300";
      case "soon": return "border-yellow-300";
      case "hungry": return "border-red-300";
      default: return "border-zoo-turquoise/40";
    }
  };

  if (loading) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-zoo-turquoise mb-8 drop-shadow-sm">Djuren</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
        {animals.map(animal => {
          const hungerStatus = getHungerStatus(animal.id, "list");
          return (
            <li
              key={animal.id}
              className="group bg-white/70 backdrop-blur rounded-2xl border border-zoo-turquoise/40 shadow-sm hover:shadow-lg transition overflow-hidden relative"
            >
              <Link to={`/animals/${animal.id}`} className="flex flex-col items-center p-6">
                <div className="relative">
                  <img
                    src={animal.imageUrl}
                    alt={animal.name}
                    width={140}
                    height={140}
                    className={`rounded-full border-4 ${getBorderColor(hungerStatus)} object-cover aspect-square bg-white transform group-hover:scale-105 transition`}
                    onError={e => {
                      (e.currentTarget as HTMLImageElement).src = "/fallback-image.jpg";
                    }}
                  />
                  <HungerBadge status={hungerStatus} />
                </div>
                <div className="mt-3 text-xl font-bold text-zoo-turquoise">{animal.name}</div>
                <div className="text-base text-zoo-turquoise/80 text-center mt-2">{animal.shortDescription}</div>
              </Link>
              
              {/* Feeding Button */}
              <div className="absolute top-4 right-4">
                <FeedingButton animalId={animal.id} animalName={animal.name} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
} 