import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAnimals, type AnimalListItem } from "../services/animals";
import { useFeeding } from "../contexts/FeedingContext";
import HungerBadge from "../components/HungerBadge";

export default function AnimalsPage() {
  const [animals, setAnimals] = useState<AnimalListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { getHungerStatus } = useFeeding();

  useEffect(() => {
    fetchAnimals()
      .then(data => setAnimals(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-zoo-accent mb-8 drop-shadow-sm">Djuren</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
        {animals.map(animal => (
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
                  className="rounded-full border-4 border-zoo-turquoise/60 object-cover aspect-square bg-white transform group-hover:scale-105 transition"
                  onError={e => {
                    (e.currentTarget as HTMLImageElement).src = "/fallback-image.jpg";
                  }}
                />
                <HungerBadge status={getHungerStatus(animal.id)} />
              </div>
              <div className="mt-3 text-xl font-bold text-zoo-accent">{animal.name}</div>
              <div className="text-base text-zoo-accent/80 text-center mt-2">{animal.shortDescription}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
} 