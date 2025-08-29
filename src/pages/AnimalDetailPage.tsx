/**
 * Animal Detail Page Component
 * 
 * Displays comprehensive information about a specific animal including all available
 * data from the API. This page serves as a complete animal profile for zoo keepers
 * and visitors, showing both basic information and detailed health/feeding status.
 * 
 * Features:
 * - Large profile image with hunger status border colors
 * - Complete animal information from API:
 *   * Basic: name, scientific name, age, descriptions
 *   * Health: medicine requirements and health status
 *   * Feeding: both local system and API feeding status
 * - Interactive buttons for feeding and cleaning actions
 * - Custom image positioning for better face visibility
 * - Random initial cleaning state initialization
 * - Responsive design with organized information sections
 * 
 * Information Sections:
 * - Animal Profile: Image, name, scientific name, age
 * - Personality: Short description of animal behavior
 * - Health Status: Medicine requirements and health info
 * - Detailed Info: Comprehensive species description
 * - Feeding Status: Local system vs API comparison
 * 
 * Game Mechanics:
 * - Animals can be fed every 4 hours (shows bucket/timer icons)
 * - Enclosures can be cleaned every 24 hours (shows broom/sparkle icons)
 * - Border colors change based on hunger status
 * - Random initial cleaning states create varied starting conditions
 */

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchAnimalById, type AnimalDetail } from "../services/animals";
import { useFeeding } from "../contexts/FeedingContext";
import { useCleaning } from "../contexts/CleaningContext";
import HungerBadge from "../components/HungerBadge";
import SolidButton from "../components/SolidButton";
import FeedingButton from "../components/FeedingButton";
import CleaningButton from "../components/CleaningButton";
import MedicationButton from "../components/MedicationButton";
import LoveMeter from "../components/LoveMeter";
import { getAnimalImageStyle } from "../utils/imagePositioning";
import MedicationBadge from "../components/MedicationBadge";

export default function AnimalDetailPage() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<AnimalDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { feedingState, getHungerStatus } = useFeeding();
  const { initializeRandomState } = useCleaning();


  // Fetch animal data when the ID parameter changes
  useEffect(() => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    fetchAnimalById(id)
      .then(setAnimal)
      .catch(err => setError(err instanceof Error ? err.message : "Failed to load animal"))
      .finally(() => setLoading(false));
  }, [id]);

  // Initialize random cleaning state if not already set
  // This ensures the animal has a cleaning state for the game mechanics
  useEffect(() => {
    if (animal) {
      initializeRandomState(animal.id);
    }
  }, [animal, initializeRandomState]);

  // Loading state
  if (loading) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  // Error state
  if (error) return <div className="min-h-[40vh] flex items-center justify-center text-2xl text-red-500">Ett fel uppstod: {error}</div>;

  // No animal data
  if (!animal) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Djur hittades inte</div>;

  // Get current feeding and hunger status for this animal
  const lastFed = feedingState[animal.id];
  const hungerStatus = getHungerStatus(animal.id, "detail");

  /**
   * Determines the border color for the animal's profile picture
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

  /**
   * Calculates the animal's age based on birth year
   */
  const calculateAge = (birthYear: number): number => {
    return new Date().getFullYear() - birthYear;
  };

  /**
   * Formats the medicine information for display
   */
  const formatMedicine = (medicine: string): string => {
    return medicine === "Inga" ? "Inga mediciner behövs" : medicine;
  };

  return (
    <div className="flex flex-col items-center">
      {/* Navigation Buttons */}
      <div className="flex gap-5 mb-6 sm:gap-10">
        <SolidButton to="/animals" variant="primary">
          Till inhägnaderna
        </SolidButton>
        <SolidButton to="/" variant="secondary">
          Till översikten
        </SolidButton>
      </div>

      {/* Animal Detail Card */}
      <div className="rounded-2xl bg-white/70 backdrop-blur border border-zoo-turquoise/40 shadow-md p-4 xs:p-8 flex flex-col items-center w-full max-w-3xl relative">
        {/* Cleaning Button - Top-left */}
        <div className="absolute top-4 left-4">
          <CleaningButton animalId={animal.id} animalName={animal.name} />
        </div>

        {/* Feeding Button - Top-right */}
        <div className="absolute top-4 right-4">
          <FeedingButton animalId={animal.id} animalName={animal.name} />
        </div>

        {/* Animal Profile Image */}
        <div className="relative mt-10 md:mt-10 mb-4 md:mb-6">
          <img
            src={animal.imageUrl}
            alt={animal.name}
            width={200}
            height={200}
            className={`rounded-full border-4 ${getBorderColor(hungerStatus)} object-cover aspect-square bg-white`}
            style={getAnimalImageStyle(animal.id)}
                                                                                                                           onError={e => {
                      (e.currentTarget as HTMLImageElement).src = "/fallback-img.png";
                    }}
          />
          <HungerBadge status={hungerStatus} />
          <MedicationBadge animalId={animal.id} requiresMedicine={animal.medicine !== "Inga"} />
        </div>
        
        {/* Animal Basic Information */}
        <h2 className="text-4xl font-bold text-zoo-turquoise mb-2">{animal.name}</h2>
        
        {/* Scientific Name */}
        <p className="text-base text-zoo-turquoise/70 italic mb-2">{animal.latinName}</p>
        
        {/* Age Information */}
        <div className="bg-zoo-turquoise/10 rounded-lg px-4 py-2 mb-4">
          <span className="text-sm text-zoo-turquoise/80">
            Ålder: {calculateAge(animal.yearOfBirth)} år
          </span>
        </div>

        {/* Short Description */}
        <p className="text-base xs:text-lg text-zoo-turquoise/90 text-center mb-4 max-w-2xl">
          {animal.shortDescription}
        </p>

                {/* Love Meter */}
        <div className="mb-6 w-full">
          <LoveMeter animalId={animal.id} animalName={animal.name} />
        </div>

        {/* Health Status and Feeding Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 w-full">
          {/* Feeding Information Section */}
          <div className="bg-white/50 rounded-lg px-4 py-3 border border-zoo-turquoise/30">
            <h3 className="text-sm xs:text-lg font-semibold text-zoo-turquoise mb-3">Matningsinformation</h3>
            
            {/* Local Feeding System Status */}
            <div>
              {lastFed ? (
                <p className="text-zoo-turquoise/80 text-sm xs:text-lg">
                  Senast matad: {new Date(lastFed).toLocaleString('sv-SE')}
                </p>
              ) : (
                <p className="text-zoo-turquoise/80 text-sm xs:text-lg">Inte matad än</p>
              )}
            </div>
          </div>
          
          {/* Medicine Information */}
          <div className="bg-white/50 rounded-lg px-4 py-3 border border-zoo-turquoise/30">
            <h3 className="text-sm xs:text-lg font-semibold text-zoo-turquoise mb-2">Mediciner</h3>
            <div className="flex items-center justify-between gap-3">
              <p className="text-zoo-turquoise/80 text-sm xs:text-lg">
                {formatMedicine(animal.medicine)}
              </p>
              <MedicationButton 
                animalId={animal.id}
                animalName={animal.name}
                requiresMedicine={animal.medicine !== "Inga"}
              />
            </div>
          </div>
        </div>

        {/* Long Description */}
        <div className="bg-white/50 rounded-lg px-4 py-3 mb-6 border border-zoo-turquoise/30">
          <h3 className="text-sm xs:text-lg font-semibold text-zoo-turquoise mb-2 text-left">Om {animal.name}</h3>
          <p className="text-zoo-turquoise/80 text-left leading-relaxed text-sm xs:text-lg">
            {animal.longDescription}
          </p>
        </div>
      </div>
    </div>
  );
} 