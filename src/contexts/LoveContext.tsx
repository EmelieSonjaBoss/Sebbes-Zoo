/**
 * Love Context
 * 
 * Manages love meters for animals with a 4-step progression system.
 * Includes random biting mechanics (20% chance) when giving love.
 */

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// Types
export type LoveState = Record<number, number>; // animalId -> love level (0-4)

interface LoveContextType {
  loveState: LoveState;
  giveLove: (animalId: number) => { success: boolean; bitten: boolean; newLevel: number };
  getLoveLevel: (animalId: number) => number;
  getLovePercentage: (animalId: number) => number; // Returns 0-100 for progress bar
  isLoveFull: (animalId: number) => boolean;
}

// Create context
const LoveContext = createContext<LoveContextType | undefined>(undefined);

// Provider component
export function LoveProvider({ children }: { children: ReactNode }) {
  const [loveState, setLoveState] = useState<LoveState>({});

  // Load love state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("zoo-love-state");
    if (saved) {
      try {
        const parsedState = JSON.parse(saved);
        setLoveState(parsedState);
      } catch (error) {
        console.error("LoveContext: Failed to parse love state:", error);
      }
    }
  }, []);

  // Save love state to localStorage whenever it changes
  useEffect(() => {
    // Only save if we actually have data
    if (Object.keys(loveState).length > 0) {
      localStorage.setItem("zoo-love-state", JSON.stringify(loveState));
    }
  }, [loveState]);

  // Auto-decrease love every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setLoveState(prev => {
        const newState = { ...prev };
        let hasChanges = false;
        
        Object.keys(newState).forEach(animalId => {
          const currentLevel = newState[Number(animalId)];
          if (currentLevel > 0) {
            newState[Number(animalId)] = currentLevel - 1;
            hasChanges = true;
          }
        });
        
        return hasChanges ? newState : prev;
      });
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, []);

  // Auto-decrease love every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setLoveState(prev => {
        const newState = { ...prev };
        let hasChanges = false;

        Object.keys(newState).forEach(animalId => {
          const currentLevel = newState[Number(animalId)];
          if (currentLevel > 0) {
            newState[Number(animalId)] = currentLevel - 1;
            hasChanges = true;
          }
        });

        return hasChanges ? newState : prev;
      });
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, []);

  /**
   * Gives love to an animal with random biting mechanics
   * @param animalId - The ID of the animal to give love to
   * @returns Object with success status, bitten status, and new love level
   */
  const giveLove = (animalId: number): { success: boolean; bitten: boolean; newLevel: number } => {
    const currentLevel = loveState[animalId] || 0;
    
    // Check if love meter is already full
    if (currentLevel >= 4) {
      return { success: false, bitten: false, newLevel: currentLevel };
    }

    // Random biting mechanic (10% chance)
    const isBitten = Math.random() < 0.10;
    
    if (isBitten) {
      // Animal bites - no love increase
      return { success: false, bitten: true, newLevel: currentLevel };
    }

    // Successfully give love - increase level
    const newLevel = Math.min(currentLevel + 1, 4);
    setLoveState(prev => ({
      ...prev,
      [animalId]: newLevel
    }));

    return { success: true, bitten: false, newLevel };
  };

  /**
   * Gets the current love level for an animal
   * @param animalId - The ID of the animal to check
   * @returns Love level (0-4)
   */
  const getLoveLevel = (animalId: number): number => {
    return loveState[animalId] || 0;
  };

  /**
   * Gets the love percentage for progress bar display
   * @param animalId - The ID of the animal to check
   * @returns Percentage (0-100)
   */
  const getLovePercentage = (animalId: number): number => {
    const level = getLoveLevel(animalId);
    return (level / 4) * 100;
  };

  /**
   * Checks if an animal's love meter is full
   * @param animalId - The ID of the animal to check
   * @returns True if love meter is full (level 4)
   */
  const isLoveFull = (animalId: number): boolean => {
    return getLoveLevel(animalId) >= 4;
  };

  return (
    <LoveContext.Provider value={{
      loveState,
      giveLove,
      getLoveLevel,
      getLovePercentage,
      isLoveFull
    }}>
      {children}
    </LoveContext.Provider>
  );
}

// Hook to use the love context
export function useLove() {
  const context = useContext(LoveContext);
  if (context === undefined) {
    throw new Error("useLove must be used within a LoveProvider");
  }
  return context;
}
