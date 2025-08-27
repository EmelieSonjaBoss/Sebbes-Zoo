/**
 * Animals Context
 * 
 * This context manages the animals data for the zoo application.
 * It handles fetching animals from the API and storing them in localStorage
 * to avoid repeated API calls and meet the requirement of not being able
 * to write to the API.
 * 
 * Features:
 * - Fetches animals from API on first load
 * - Stores complete animal data in localStorage
 * - Loads from localStorage on subsequent visits
 * - Provides animals data to all components
 * - Handles loading and error states
 */

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { fetchAnimals, type AnimalListItem, type AnimalDetail } from "../services/animals";

/**
 * Type definition for the animals context
 * Provides animals data and loading states
 */
type AnimalsContextType = {
  animals: AnimalListItem[];
  loading: boolean;
  error: string | null;
  refreshAnimals: () => Promise<void>;
  getAnimalById: (id: number) => AnimalDetail | null;
};

// Create the context
const AnimalsContext = createContext<AnimalsContextType | undefined>(undefined);

/**
 * Animals Provider Component
 * 
 * Wraps the application to provide animals data to all child components.
 * Manages animals data persistence and provides animals-related functions.
 */
export function AnimalsProvider({ children }: { children: ReactNode }) {
  const [animals, setAnimals] = useState<AnimalListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load animals from localStorage or fetch from API
  useEffect(() => {
    loadAnimals();
  }, []);

  /**
   * Loads animals from localStorage or fetches from API if not available
   */
  const loadAnimals = async () => {
    try {
      setLoading(true);
      setError(null);

      // Always fetch from API first to ensure fresh data
      // Then cache it in localStorage for future use
      await refreshAnimals();
    } catch (err) {
      // If API fails, try to load from localStorage as fallback
      const savedAnimals = localStorage.getItem("zoo-animals-data");
      if (savedAnimals) {
        try {
          const parsedAnimals = JSON.parse(savedAnimals);
          setAnimals(parsedAnimals);
          setLoading(false);
          return;
        } catch {
          // Invalid JSON, continue with error
        }
      }
      
      setError(err instanceof Error ? err.message : "Failed to load animals");
      setLoading(false);
    }
  };

  /**
   * Fetches fresh animals data from API and stores in localStorage
   */
  const refreshAnimals = async () => {
    try {
      setLoading(true);
      setError(null);

      const freshAnimals = await fetchAnimals();
      setAnimals(freshAnimals);
      
      // Store in localStorage
      localStorage.setItem("zoo-animals-data", JSON.stringify(freshAnimals));
      
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch animals");
      setLoading(false);
    }
  };

  /**
   * Gets a specific animal by ID from the stored animals data
   * @param id - The animal's unique identifier
   * @returns The animal detail or null if not found
   */
  const getAnimalById = (id: number): AnimalDetail | null => {
    // For now, we only have AnimalListItem in localStorage
    // We could extend this to store full AnimalDetail objects
    // or fetch individual animals as needed
    const animal = animals.find(a => a.id === id);
    return animal ? { ...animal } as AnimalDetail : null;
  };

  return (
    <AnimalsContext.Provider value={{ 
      animals, 
      loading, 
      error, 
      refreshAnimals, 
      getAnimalById 
    }}>
      {children}
    </AnimalsContext.Provider>
  );
}

/**
 * Hook to use the animals context
 * Must be used within an AnimalsProvider
 * @returns The animals context with all functions and state
 * @throws Error if used outside of AnimalsProvider
 */
export function useAnimals() {
  const context = useContext(AnimalsContext);
  if (!context) {
    throw new Error("useAnimals must be used within AnimalsProvider");
  }
  return context;
}
