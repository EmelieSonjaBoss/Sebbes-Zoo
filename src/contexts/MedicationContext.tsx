/**
 * Medication Context
 * 
 * Manages medication administration for animals that require medicine.
 * Provides a 6-hour cooldown system between medication doses.
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// Types
export type MedicationState = Record<number, number>; // animalId -> lastMedicationTimestamp

interface MedicationContextType {
  medicationState: MedicationState;
  giveMedication: (animalId: number) => void;
  canGiveMedication: (animalId: number) => boolean;
  getMedicationStatus: (animalId: number) => "medicated" | "needs_medication";
  getTimeUntilNextMedication: (animalId: number) => number; // Returns hours until next medication
}

// Create context
const MedicationContext = createContext<MedicationContextType | undefined>(undefined);

// Provider component
export function MedicationProvider({ children }: { children: ReactNode }) {
  const [medicationState, setMedicationState] = useState<MedicationState>({});

  // Load medication state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("zoo-medication-state");
    if (saved) {
      try {
        const parsedState = JSON.parse(saved);
        setMedicationState(parsedState);
      } catch (error) {
        console.error("MedicationContext: Failed to parse medication state:", error);
      }
    }
  }, []);

  // Save medication state to localStorage whenever it changes
  useEffect(() => {
    // Only save if we actually have data
    if (Object.keys(medicationState).length > 0) {
      localStorage.setItem("zoo-medication-state", JSON.stringify(medicationState));
    }
  }, [medicationState]);

  /**
   * Gives medication to an animal by updating their last medication timestamp
   * @param animalId - The ID of the animal to medicate
   */
  const giveMedication = (animalId: number) => {
    setMedicationState(prev => ({
      ...prev,
      [animalId]: Date.now()
    }));
  };

  /**
   * Checks if an animal can receive medication (6-hour cooldown period has passed)
   * @param animalId - The ID of the animal to check
   * @returns True if the animal can receive medication, false otherwise
   */
  const canGiveMedication = (animalId: number): boolean => {
    const lastMedication = medicationState[animalId];
    if (!lastMedication) return true; // Can always medicate if never medicated

    const hoursSinceMedication = (Date.now() - lastMedication) / (1000 * 60 * 60);
    return hoursSinceMedication >= 6; // Can medicate after 6 hours
  };

  /**
   * Determines the medication status of an animal
   * @param animalId - The ID of the animal to check
   * @returns Medication status: "medicated" or "needs_medication"
   */
  const getMedicationStatus = (animalId: number): "medicated" | "needs_medication" => {
    const lastMedication = medicationState[animalId];
    if (!lastMedication) return "needs_medication";

    const hoursSinceMedication = (Date.now() - lastMedication) / (1000 * 60 * 60);
    return hoursSinceMedication < 6 ? "medicated" : "needs_medication";
  };

  /**
   * Gets the time until next medication can be given
   * @param animalId - The ID of the animal to check
   * @returns Hours until next medication (0 if ready now)
   */
  const getTimeUntilNextMedication = (animalId: number): number => {
    const lastMedication = medicationState[animalId];
    if (!lastMedication) return 0; // Ready now

    const hoursSinceMedication = (Date.now() - lastMedication) / (1000 * 60 * 60);
    const hoursUntilNext = 6 - hoursSinceMedication;
    return Math.max(0, hoursUntilNext);
  };

  return (
    <MedicationContext.Provider value={{
      medicationState,
      giveMedication,
      canGiveMedication,
      getMedicationStatus,
      getTimeUntilNextMedication
    }}>
      {children}
    </MedicationContext.Provider>
  );
}

// Hook to use the medication context
export function useMedication() {
  const context = useContext(MedicationContext);
  if (context === undefined) {
    throw new Error("useMedication must be used within a MedicationProvider");
  }
  return context;
}
