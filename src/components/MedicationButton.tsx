/**
 * Medication Button Component
 * 
 * Displays a medication button for animals that require medicine.
 * Shows current medication status and enforces 6-hour cooldown.
 */

import { useMedication } from "../contexts/MedicationContext";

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
      giveMedication(animalId);
    }
  };

  // Button states
  const getButtonStyle = () => {
    if (canMedicate) {
      return "bg-green-500 hover:bg-green-600 text-white";
    } else {
      return "bg-gray-400 cursor-not-allowed text-white";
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
        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${getButtonStyle()}`}
        title={canMedicate ? `Ge medicin till ${animalName}` : `Vänta ${timeUntilNext.toFixed(1)} timmar`}
      >
        {getButtonText()}
      </button>
      
      <div className="text-xs text-zoo-turquoise/70">
       
      </div>
    </div>
  );
}
