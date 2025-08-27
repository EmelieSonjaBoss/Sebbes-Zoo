/**
 * Cleaning Context
 * 
 * This context manages the cleaning state for all animal enclosures in the zoo.
 * It tracks when each enclosure was last cleaned and provides functions to:
 * - Clean enclosures and update their cleaning timestamps
 * - Check cleaning status based on time since last cleaning
 * - Determine if an enclosure can be cleaned (cooldown system)
 * - Initialize random initial states for enclosures
 * - Persist cleaning data in localStorage
 * 
 * Cleaning System:
 * - 24-hour cleaning cycle for all enclosures
 * - Random initial states: 40% clean, 60% dirty
 * - Status indicators: "clean", "soon", "dirty"
 * - One-time initialization to prevent re-randomization on reload
 */

import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

/**
 * Type definition for the cleaning context
 * Provides all cleaning-related functions and state
 */
type CleaningContextType = {
  cleaningState: Record<number, number>; // animalId -> last cleaned timestamp
  cleanEnclosure: (animalId: number) => void;
  getCleaningStatus: (animalId: number, page: "detail" | "list" | "home") => "clean" | "soon" | "dirty";
  canClean: (animalId: number) => boolean;
  initializeRandomState: (animalId: number) => void;
};

// Create the context
const CleaningContext = createContext<CleaningContextType | undefined>(undefined);

/**
 * Hook to use the cleaning context
 * Must be used within a CleaningProvider
 * @returns The cleaning context with all functions and state
 * @throws Error if used outside of CleaningProvider
 */
export function useCleaning() {
  const context = useContext(CleaningContext);
  if (context === undefined) {
    throw new Error("useCleaning must be used within a CleaningProvider");
  }
  return context;
}

/**
 * Cleaning Provider Component
 * 
 * Wraps the application to provide cleaning functionality to all child components.
 * Manages cleaning state persistence and provides cleaning-related functions.
 * Initializes random cleaning states for enclosures on first load.
 */
export function CleaningProvider({ children }: { children: ReactNode }) {
  const [cleaningState, setCleaningState] = useState<Record<number, number>>({});
  const [initializedAnimals, setInitializedAnimals] = useState<Set<number>>(new Set());
  


  // Load cleaning state and initialized animals from localStorage on mount
  useEffect(() => {
    const savedCleaning = localStorage.getItem("zoo-cleaning-state");
    const savedInitialized = localStorage.getItem("zoo-cleaning-initialized");
    
    if (savedCleaning) {
      try {
        const parsedCleaning = JSON.parse(savedCleaning);
        setCleaningState(parsedCleaning);
      } catch (error) {
        console.error("❌ CleaningContext: Failed to parse cleaning state:", error);
      }
    }
    
    if (savedInitialized) {
      try {
        const initializedArray = JSON.parse(savedInitialized);
        setInitializedAnimals(new Set(initializedArray));
      } catch (error) {
        console.error("❌ CleaningContext: Failed to parse initialized animals:", error);
      }
    }
  }, []);



  // Save cleaning state to localStorage whenever it changes
  useEffect(() => {
    // Only save if we actually have data
    if (Object.keys(cleaningState).length > 0) {
      localStorage.setItem("zoo-cleaning-state", JSON.stringify(cleaningState));
    }
  }, [cleaningState]);

  // Save initialized animals to localStorage whenever it changes
  useEffect(() => {
    // Only save if we actually have data
    if (initializedAnimals.size > 0) {
      localStorage.setItem("zoo-cleaning-initialized", JSON.stringify(Array.from(initializedAnimals)));
    }
  }, [initializedAnimals]);

  /**
   * Cleans an enclosure by updating its last cleaning timestamp
   * @param animalId - The ID of the animal whose enclosure to clean
   */
  const cleanEnclosure = (animalId: number) => {
    setCleaningState(prev => ({
      ...prev,
      [animalId]: Date.now()
    }));
  };

  /**
   * Determines the cleaning status of an enclosure based on time since last cleaning
   * @param animalId - The ID of the animal to check
   * @param page - The page context (affects timing rules)
   * @returns Cleaning status: "clean", "soon", or "dirty"
   */
  const getCleaningStatus = (animalId: number, page: "detail" | "list" | "home"): "clean" | "soon" | "dirty" => {
    const lastCleaned = cleaningState[animalId];
    
    // If no cleaning state exists, it's dirty
    if (!lastCleaned) {
      return "dirty";
    }

    const hoursSinceCleaned = (Date.now() - lastCleaned) / (1000 * 60 * 60); // Convert to hours

    if (page === "detail") {
      if (hoursSinceCleaned < 24) {
        return "clean";
      }
      return "dirty";
    } else {
      if (hoursSinceCleaned < 20) {
        return "clean";
      }
      if (hoursSinceCleaned < 24) {
        return "soon";
      }
      return "dirty";
    }
  };

  /**
   * Checks if an enclosure can be cleaned (cooldown period has passed)
   * @param animalId - The ID of the animal to check
   * @returns True if the enclosure can be cleaned, false otherwise
   */
  const canClean = (animalId: number): boolean => {
    const lastCleaned = cleaningState[animalId];
    if (!lastCleaned) return true; // Can always clean if never cleaned

    const hoursSinceCleaned = (Date.now() - lastCleaned) / (1000 * 60 * 60);
    return hoursSinceCleaned >= 24; // Can clean after 24 hours
  };

  /**
   * Initialize random initial state for an enclosure
   * This function runs only once per animal to set initial cleaning states
   * @param animalId - The ID of the animal to initialize
   */
  const initializeRandomState = (animalId: number) => {
    // CRITICAL: Check localStorage directly for ANY saved data
    // This prevents overwriting saved states even before they're loaded into state
    const savedCleaning = localStorage.getItem("zoo-cleaning-state");
    const savedFeeding = localStorage.getItem("zoo-feeding-state");
    
    // Check if there's meaningful saved data (not just empty objects)
    const hasSavedCleaning = savedCleaning && savedCleaning !== "{}";
    const hasSavedFeeding = savedFeeding && savedFeeding !== "{}";
    
    if (hasSavedCleaning || hasSavedFeeding) {
      return;
    }
    
    // For first-time visitors or after clearing data, always initialize
    // Only skip if this animal was already initialized in this session
    if (initializedAnimals.has(animalId)) {
      return;
    }
    
    // Check if animal already has a cleaning state (shouldn't happen for first-time visitors)
    if (cleaningState[animalId] !== undefined) {
      return;
    }

    // Generate random state: 40% clean, 60% dirty
    const random = Math.random();
    
    if (random < 0.4) {
      // Clean - set to a recent time (within last 12 hours)
      const hoursAgo = random * 12; // 0-12 hours ago
      const pastTime = Date.now() - (hoursAgo * 60 * 60 * 1000);
      
      // Use a callback to ensure we get the latest state
      setCleaningState(prev => ({
        ...prev,
        [animalId]: pastTime
      }));
    }
    // Dirty - don't set a cleaning state, let it remain undefined (which means dirty)
    // This will make the getCleaningStatus return "dirty"
    
    // Mark this animal as initialized
    setInitializedAnimals(prev => new Set(prev).add(animalId));
  };

  return (
    <CleaningContext.Provider value={{
      cleaningState,
      cleanEnclosure,
      getCleaningStatus,
      canClean,
      initializeRandomState
    }}>
      {children}
    </CleaningContext.Provider>
  );
} 