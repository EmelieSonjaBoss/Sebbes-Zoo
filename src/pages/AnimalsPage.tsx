/**
 * Animals Page Component
 * 
 * Displays a comprehensive list of all animals in the zoo with their current status.
 * Each animal card shows hunger status, cleaning status, and provides interactive
 * buttons for feeding and cleaning actions.
 * 
 * Features:
 * - Grid layout of animal cards with responsive design
 * - Hunger status indicators with color-coded borders
 * - Feeding buttons (top-right) with cooldown system
 * - Cleaning buttons (top-left) with 24-hour cycle
 * - Custom image positioning for better face visibility
 * - Random initial cleaning states for enclosures
 * - Navigation to individual animal detail pages
 * 
 * Game Mechanics:
 * - Animals can be fed every 4 hours (shows bucket/timer icons)
 * - Enclosures can be cleaned every 24 hours (shows broom/sparkle icons)
 * - Border colors change based on hunger status
 * - Random initial cleaning states create varied starting conditions
 */

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFeeding } from "../contexts/FeedingContext";
import { useCleaning } from "../contexts/CleaningContext";
import { useAnimals } from "../contexts/AnimalsContext";
import HungerBadge from "../components/HungerBadge";
import FeedingButton from "../components/FeedingButton";
import CleaningButton from "../components/CleaningButton";
import MedicationBadge from "../components/MedicationBadge";
import { getAnimalImageStyle } from "../utils/imagePositioning";
import type { AnimalDetail } from "../services/animals";

export default function AnimalsPage() {
  // Get all the data we need from our contexts
  const { animals, loading, error } = useAnimals();
  const { getHungerStatus } = useFeeding();
  const { initializeRandomState } = useCleaning();

  // Initialize random cleaning states for all animals
  // This runs once per animal to create varied starting conditions
  useEffect(() => {
    if (animals.length > 0) {
      animals.forEach((animal: AnimalDetail) => {
        initializeRandomState(animal.id);
      });
    }
  }, [animals, initializeRandomState]);

  /**
   * Determines the border color for an animal's profile picture
   * based on their current hunger status
   */
  const getBorderColor = (status: "fed" | "soon" | "hungry") => {
    switch (status) {
      case "fed": return "border-green-300";
      case "soon": return "border-yellow-300";
      case "hungry": return "border-red-300";
      default: return "border-zoo-turquoise/40";
    }
  };

  // Loading state
  if (loading) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  // Error state
  if (error) return <div className="min-h-[40vh] flex items-center justify-center text-2xl text-red-500">Ett fel uppstod: {error}</div>;

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-zoo-turquoise mb-8 drop-shadow-sm">Djuren</h2>
      
      {/* Animals Grid - This grid centers single animals on the last row */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full place-content-center">
        {animals.map((animal: AnimalDetail) => {
          const hungerStatus = getHungerStatus(animal.id, "list");

          return (
            <li
              key={animal.id}
              className="group bg-white/70 backdrop-blur rounded-2xl border border-zoo-turquoise/40 shadow-sm hover:shadow-lg transition overflow-hidden relative"
            >
              {/* Animal Card Content - Clickable Link */}
              <Link to={`/animals/${animal.id}`} className="flex flex-col items-center p-6">
                <div className="relative mt-10 md:mt-16 mb-2 md:mb-4">
                  <img
                    src={animal.imageUrl}
                    alt={animal.name}
                    width={140}
                    height={140}
                    className={`rounded-full border-4 ${getBorderColor(hungerStatus)} object-cover aspect-square bg-white transform group-hover:scale-105 transition`}
                    style={getAnimalImageStyle(animal.id)}
                                                                                                                                                           onError={e => {
                      (e.currentTarget as HTMLImageElement).src = "/fallback-img.png";
                    }}
                  />
                  <HungerBadge status={hungerStatus} />
                  <MedicationBadge animalId={animal.id} requiresMedicine={animal.medicine !== "Inga"} />
                </div>
                <div className="mt-3 text-xl font-bold text-zoo-turquoise">{animal.name}</div>
                <div className="text-sm xs:text-base text-zoo-turquoise/80 text-center mt-2">{animal.shortDescription}</div>
              </Link>

              {/* Cleaning Button - Top-left */}
              <div className="absolute top-4 left-4">
                <CleaningButton animalId={animal.id} animalName={animal.name} />
              </div>

              {/* Feeding Button - Top-right */}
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