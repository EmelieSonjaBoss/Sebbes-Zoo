/**
 * Medication Badge Component
 * 
 * Displays a medication indicator badge for animals that require medicine.
 * Positioned on the bottom-right of animal images, similar to HungerBadge.
 */

import { useMedication } from "../contexts/MedicationContext";

interface MedicationBadgeProps {
  animalId: number;
  requiresMedicine: boolean;
}

export default function MedicationBadge({ animalId, requiresMedicine }: MedicationBadgeProps) {
  const { canGiveMedication } = useMedication();

  // Don't show badge if animal doesn't need medicine
  if (!requiresMedicine) {
    return null;
  }

  const canMedicate = canGiveMedication(animalId);

  // Determine badge appearance based on medication status
  const getBadgeStyle = () => {
    if (canMedicate) {
      // Can give medication - show active pill badge
      return "bg-red-100 text-white border-white-100 shadow-sm animate-pulse";
    } else {
      // On cooldown - show muted pill badge
      return "border-none";
    }
  };

  const getPillEmoji = () => {
    if (canMedicate) {
      return "💊"; // Active pill
    } else {
      return ""; // No pill
    }
  };

  return (
    <div 
      className={`absolute -bottom-0 -right-0 w-8 h-8 rounded-full border-2 ${getBadgeStyle()} flex items-center justify-center text-m font-bold `}
      title={canMedicate ? "Behöver medicin" : "Redan medicinerad"}
    >
      {getPillEmoji()}
    </div>
  );
}
