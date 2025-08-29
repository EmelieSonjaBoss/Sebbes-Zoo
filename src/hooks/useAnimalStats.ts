import { useMemo } from "react";
import { useFeeding } from "../contexts/FeedingContext";
import { useMedication } from "../contexts/MedicationContext";
import { useLove } from "../contexts/LoveContext";

export function useAnimalStats(animals: any[]) {
  const { getHungerStatus } = useFeeding();
  const { canGiveMedication } = useMedication();
  const { getLoveLevel } = useLove();
  
  const hungerCounts = useMemo(() => {
    if (animals.length === 0) return { hungry: 0, soon: 0 };
    
    const hungry = animals.filter(animal => getHungerStatus(animal.id, "home") === "hungry").length;
    const soon = animals.filter(animal => getHungerStatus(animal.id, "home") === "soon").length;
    
    return { hungry, soon };
  }, [animals, getHungerStatus]);

  const medicationCounts = useMemo(() => {
    if (animals.length === 0) return { needMedication: 0, wantLove: 0 };
    
    const needMedication = animals.filter(animal => 
      animal.medicine !== "Inga" && canGiveMedication(animal.id)
    ).length;
    const wantLove = animals.filter(animal => getLoveLevel(animal.id) < 2).length;
    
    return { needMedication, wantLove };
  }, [animals, canGiveMedication, getLoveLevel]);

  return { hungerCounts, medicationCounts, getHungerStatus };
}
