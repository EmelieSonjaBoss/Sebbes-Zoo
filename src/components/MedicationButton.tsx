/**
 * Medication Button Component
 * 
 * Displays a medication button for animals that require medicine.
 * Shows current medication status and enforces 6-hour cooldown.
 */

import { useMedication } from "../contexts/MedicationContext";
import { playSound } from "../utils/playSound";

interface MedicationButtonProps {
  animalId: number;
  animalName: string;
  requiresMedicine: boolean;
}

export default function MedicationButton({ animalId, animalName, requiresMedicine }: MedicationButtonProps) {
  const { 
    canGiveMedication, 
    giveMedication,  
    getTimeUntilNextMedication 
  } = useMedication();

  // Don't show button if animal doesn't need medicine
  if (!requiresMedicine) {
    return null;
  }

  const canMedicate = canGiveMedication(animalId);
  const timeUntilNext = getTimeUntilNextMedication(animalId);

  const handleMedication = () => {
    if (canMedicate) {
      playSound("./pill-bottle.mp3", 0.5);
      giveMedication(animalId);
    }
  };



  const getButtonText = () => {
    if (canMedicate) {
      return "Ge medicin";
    } else {
      if (timeUntilNext > 0) {
        const hours = Math.floor(timeUntilNext);
        const minutes = Math.floor((timeUntilNext - hours) * 60);
        if (hours > 0) {
          return `${hours}h ${minutes}m`;
        } else {
          return `${minutes}m`;
        }
      }
      return "Redan medicinerad";
    }
  };


  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleMedication}
        disabled={!canMedicate}
        className={`whitespace-nowrap xs-0 xs:mx-0.1 my-0.1 px-1.5 py-3 xs:px-6 text-xs xs:text-lg rounded-4xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 ${
          canMedicate 
            ? "bg-zoo-turquoise text-white hover:bg-zoo-turquoise/90" 
            : "bg-gray-400 cursor-not-allowed text-white"
        }`}
        title={canMedicate ? `Ge medicin till ${animalName}` : `Vänta ${timeUntilNext.toFixed(1)} timmar`}
      >
        {getButtonText()}
      </button>
      
      <div className="text-xs text-zoo-turquoise/70">
       
      </div>
    </div>
  );
}
