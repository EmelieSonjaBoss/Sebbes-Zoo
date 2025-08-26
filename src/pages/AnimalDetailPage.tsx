import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchAnimalById, type AnimalDetail } from "../services/animals";
import { useFeeding } from "../contexts/FeedingContext";
import HungerBadge from "../components/HungerBadge";
import SolidButton from "../components/SolidButton";
import FeedingButton from "../components/FeedingButton";

export default function AnimalDetailPage() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<AnimalDetail | null>(null);
  const { feedingState, getHungerStatus } = useFeeding();

  useEffect(() => {
    if (!id) return;
    fetchAnimalById(id).then(setAnimal);
  }, [id]);

  if (!animal) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  const lastFed = feedingState[animal.id];
  const hungerStatus = getHungerStatus(animal.id, "detail");

  const getBorderColor = (status: "fed" | "soon" | "hungry") => {
    switch (status) {
      case "fed": return "border-green-300";
      case "soon": return "border-yellow-300";
      case "hungry": return "border-red-300";
      default: return "border-zoo-turquoise/40";
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Navigation Buttons */}
      <div className="flex gap-4 mb-6">
        <SolidButton to="/animals" variant="primary">
          Till inhägnaderna
        </SolidButton>
        <SolidButton to="/" variant="secondary">
          Till översikten
        </SolidButton>
      </div>

      <div className="rounded-2xl bg-white/70 backdrop-blur border border-zoo-turquoise/40 shadow-md p-8 flex flex-col items-center w-full max-w-2xl relative">
        {/* Feeding Button - Top-right corner like AnimalsPage */}
        <div className="absolute top-4 right-4">
          <FeedingButton animalId={animal.id} animalName={animal.name} />
        </div>

        <div className="relative">
          <img
            src={animal.imageUrl}
            alt={animal.name}
            width={200}
            height={200}
            className={`rounded-full border-4 ${getBorderColor(hungerStatus)} object-cover aspect-square bg-white`}
            onError={e => {
              (e.currentTarget as HTMLImageElement).src = "/fallback-image.jpg";
            }}
          />
          <HungerBadge status={hungerStatus} />
        </div>
        <h2 className="text-4xl font-bold text-zoo-turquoise mb-4">{animal.name}</h2>
        <p className="text-lg text-zoo-turquoise/90 text-center mb-6">{animal.longDescription}</p>
        
        {/* Last Fed Info */}
        {lastFed && (
          <p className="text-sm text-zoo-turquoise/70 text-center">
            Senast matad: {new Date(lastFed).toLocaleString('sv-SE')}
          </p>
        )}
      </div>
    </div>
  );
} 