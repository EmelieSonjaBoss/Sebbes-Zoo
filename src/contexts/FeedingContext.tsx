import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type FeedingState = {
  [animalId: number]: number; // animalId -> lastFed timestamp
};

type FeedingContextType = {
  feedingState: FeedingState;
  feedAnimal: (animalId: number) => void;
  getHungerStatus: (animalId: number, page: "detail" | "list" | "home") => "fed" | "soon" | "hungry";
  canFeed: (animalId: number) => boolean;
};

const FeedingContext = createContext<FeedingContextType | undefined>(undefined);

export function FeedingProvider({ children }: { children: ReactNode }) {
  const [feedingState, setFeedingState] = useState<FeedingState>({});

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("zoo-feeding-state");
    if (saved) {
      try {
        setFeedingState(JSON.parse(saved));
      } catch {
        // Invalid JSON, start fresh
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("zoo-feeding-state", JSON.stringify(feedingState));
  }, [feedingState]);

  const feedAnimal = (animalId: number) => {
    setFeedingState(prev => ({
      ...prev,
      [animalId]: Date.now()
    }));
  };

  const getHungerStatus = (animalId: number, page: "detail" | "list" | "home"): "fed" | "soon" | "hungry" => {
    const lastFed = feedingState[animalId];
    if (!lastFed) return "hungry";
    
    const minutesSinceFed = (Date.now() - lastFed) / (1000 * 60);
    
    if (page === "detail") {
      // Detail page: 4-minute rule for feeding button (TESTING: normally 4 hours)
      if (minutesSinceFed < 4) return "fed";
      return "hungry";
    } else {
      // List and home pages: 3min warning, 5min needs food (TESTING: normally 3h/5h)
      if (minutesSinceFed < 3) return "fed";
      if (minutesSinceFed < 5) return "soon";
      return "hungry";
    }
  };

  const canFeed = (animalId: number): boolean => {
    const lastFed = feedingState[animalId];
    if (!lastFed) return true;
    
    const minutesSinceFed = (Date.now() - lastFed) / (1000 * 60);
    // Detail page: can feed after 4 minutes (TESTING: normally 4 hours)
    return minutesSinceFed >= 4;
  };

  return (
    <FeedingContext.Provider value={{ feedingState, feedAnimal, getHungerStatus, canFeed }}>
      {children}
    </FeedingContext.Provider>
  );
}

export function useFeeding() {
  const context = useContext(FeedingContext);
  if (!context) {
    throw new Error("useFeeding must be used within FeedingProvider");
  }
  return context;
} 