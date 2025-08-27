/**
 * Feeding Context
 * 
 * This context manages the feeding state for all animals in the zoo.
 * It tracks when each animal was last fed and provides functions to:
 * - Feed animals and update their feeding timestamps
 * - Check hunger status based on time since last feeding
 * - Determine if an animal can be fed (cooldown system)
 * - Persist feeding data in localStorage
 * 
 * Hunger System:
 * - Detail page: 4-hour feeding cooldown
 * - List/Home pages: 3-hour "fed" status, 5-hour "soon" warning
 * - Animals become "hungry" after their respective time limits
 */

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

/**
 * Type definition for feeding state
 * Maps animal IDs to their last feeding timestamp
 */
type FeedingState = {
  [animalId: number]: number; // animalId -> lastFed timestamp
};

/**
 * Type definition for the feeding context
 * Provides all feeding-related functions and state
 */
type FeedingContextType = {
  feedingState: FeedingState;
  feedAnimal: (animalId: number) => void;
  getHungerStatus: (animalId: number, page: "detail" | "list" | "home") => "fed" | "soon" | "hungry";
  canFeed: (animalId: number) => boolean;
};

// Create the context
const FeedingContext = createContext<FeedingContextType | undefined>(undefined);

/**
 * Feeding Provider Component
 * 
 * Wraps the application to provide feeding functionality to all child components.
 * Manages feeding state persistence and provides feeding-related functions.
 */
export function FeedingProvider({ children }: { children: ReactNode }) {
  const [feedingState, setFeedingState] = useState<FeedingState>({});
  


  // Load feeding state from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem("zoo-feeding-state");
    if (saved) {
      try {
        const parsedState = JSON.parse(saved);
        setFeedingState(parsedState);
      } catch (error) {
        console.error("❌ FeedingContext: Failed to parse feeding state:", error);
      }
    }
  }, []);

  // Save feeding state to localStorage whenever it changes
  useEffect(() => {
    // Only save if we actually have data
    if (Object.keys(feedingState).length > 0) {
      localStorage.setItem("zoo-feeding-state", JSON.stringify(feedingState));
    }
  }, [feedingState]);

  /**
   * Feeds an animal by updating their last feeding timestamp
   * @param animalId - The ID of the animal to feed
   */
  const feedAnimal = (animalId: number) => {
    setFeedingState(prev => ({
      ...prev,
      [animalId]: Date.now()
    }));
  };

  /**
   * Determines the hunger status of an animal based on time since last feeding
   * @param animalId - The ID of the animal to check
   * @param page - The page context (affects timing rules)
   * @returns Hunger status: "fed", "soon", or "hungry"
   */
  const getHungerStatus = (animalId: number, page: "detail" | "list" | "home"): "fed" | "soon" | "hungry" => {
    const lastFed = feedingState[animalId];
    if (!lastFed) return "hungry";

    const hoursSinceFed = (Date.now() - lastFed) / (1000 * 60 * 60); // Convert to hours

    if (page === "detail") {
      if (hoursSinceFed < 3) return "fed"; // 3 hours for detail page
      if (hoursSinceFed < 5) return "soon"; // 5 hours for detail page
      return "hungry";
    } else {
      if (hoursSinceFed < 3) return "fed"; // 3 hours for list/home pages
      if (hoursSinceFed < 5) return "soon"; // 5 hours for list/home pages
      return "hungry";
    }
  };

  /**
   * Checks if an animal can be fed (cooldown period has passed)
   * @param animalId - The ID of the animal to check
   * @returns True if the animal can be fed, false otherwise
   */
  const canFeed = (animalId: number): boolean => {
    const lastFed = feedingState[animalId];
    if (!lastFed) return true; // Can always feed if never fed

    const hoursSinceFed = (Date.now() - lastFed) / (1000 * 60 * 60);
    return hoursSinceFed >= 4; // Can feed after 4 hours
  };

  return (
    <FeedingContext.Provider value={{ feedingState, feedAnimal, getHungerStatus, canFeed }}>
      {children}
    </FeedingContext.Provider>
  );
}

/**
 * Hook to use the feeding context
 * Must be used within a FeedingProvider
 * @returns The feeding context with all functions and state
 * @throws Error if used outside of FeedingProvider
 */
export function useFeeding() {
  const context = useContext(FeedingContext);
  if (!context) {
    throw new Error("useFeeding must be used within FeedingProvider");
  }
  return context;
} 