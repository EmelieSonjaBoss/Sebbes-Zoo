import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type FeedingState = {
  [animalId: number]: number; // animalId -> lastFed timestamp
};

type FeedingContextType = {
  feedingState: FeedingState;
  feedAnimal: (animalId: number) => void;
  getHungerStatus: (animalId: number) => "fed" | "soon" | "hungry";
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

  const getHungerStatus = (animalId: number): "fed" | "soon" | "hungry" => {
    const lastFed = feedingState[animalId];
    if (!lastFed) return "hungry";
    
    const hoursSinceFed = (Date.now() - lastFed) / (1000 * 60 * 60);
    
    if (hoursSinceFed < 3) return "fed";
    if (hoursSinceFed < 5) return "soon";
    return "hungry";
  };

  return (
    <FeedingContext.Provider value={{ feedingState, feedAnimal, getHungerStatus }}>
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