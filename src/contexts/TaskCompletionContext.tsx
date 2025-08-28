/**
 * Task Completion Context
 * 
 * Globally tracks when all zoo tasks are completed and manages
 * the completion alert that can appear from anywhere in the app.
 */

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAnimals } from "./AnimalsContext";
import { useFeeding } from "./FeedingContext";
import { useCleaning } from "./CleaningContext";
import { useMedication } from "./MedicationContext";


interface TaskCompletionContextType {
  showCompletionAlert: boolean;
  setShowCompletionAlert: (show: boolean) => void;
  allTasksCompleted: boolean;
}

const TaskCompletionContext = createContext<TaskCompletionContextType | undefined>(undefined);

export function TaskCompletionProvider({ children }: { children: React.ReactNode }) {
  const [showCompletionAlert, setShowCompletionAlert] = useState(false);
  const [lastCompletionState, setLastCompletionState] = useState(false);
  
  // Get all the contexts we need to check task completion
  const { animals } = useAnimals();
  const { getHungerStatus } = useFeeding();
  const { getCleaningStatus } = useCleaning();
  const { canGiveMedication } = useMedication();


  // Check if all tasks are completed - this is what determines when to show the celebration alert
  const checkTaskCompletion = () => {
    // Make sure we have animals loaded before checking anything
    if (animals.length === 0) {
      console.log("⚠️ Task Completion: No animals loaded yet");
      return false;
    }

    // Check hunger status
    const hungryCount = animals.filter(animal => 
      getHungerStatus(animal.id, "home") === "hungry"
    ).length;

    // Check medication needs
    const needMedicationCount = animals.filter(animal => 
      animal.medicine !== "Inga" && canGiveMedication(animal.id)
    ).length;

    // Check cleaning status
    const needCleaningCount = animals.filter(animal => 
      getCleaningStatus(animal.id, "home") === "dirty"
    ).length;

    // Love is NOT included in completion criteria - it's a bonus feature
    // const needLoveCount = animals.filter(animal => getLoveLevel(animal.id) < 2).length;

    const allTasksCompleted = hungryCount === 0 && needMedicationCount === 0 && needCleaningCount === 0;
    
    // Debug logging
    console.log("🔍 Task Completion Check:", {
      totalAnimals: animals.length,
      hungryCount,
      needMedicationCount,
      needCleaningCount,
      allTasksCompleted,
      lastCompletionState
    });
    
    return allTasksCompleted;
  };

  // Monitor task completion and show alert when appropriate
  useEffect(() => {
    // Wait for animals to be loaded
    if (animals.length === 0) {
      return;
    }

    const currentCompletionState = checkTaskCompletion();
    
    // Debug logging for state transitions
    console.log("🔄 Completion State Change:", {
      current: currentCompletionState,
      last: lastCompletionState,
      shouldShowAlert: currentCompletionState && !lastCompletionState
    });
    
    // Only show alert when transitioning from incomplete to complete
    if (currentCompletionState && !lastCompletionState) {
      console.log("🎉 SHOWING COMPLETION ALERT!");
      setShowCompletionAlert(true);
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => setShowCompletionAlert(false), 5000);
      return () => clearTimeout(timer);
    }
    
    // Update the last completion state
    setLastCompletionState(currentCompletionState);
  }, [animals, getHungerStatus, canGiveMedication, getCleaningStatus, lastCompletionState]);

  const value: TaskCompletionContextType = {
    showCompletionAlert,
    setShowCompletionAlert,
    allTasksCompleted: lastCompletionState
  };

  return (
    <TaskCompletionContext.Provider value={value}>
      {children}
    </TaskCompletionContext.Provider>
  );
}

export function useTaskCompletion() {
  const context = useContext(TaskCompletionContext);
  if (context === undefined) {
    throw new Error("useTaskCompletion must be used within a TaskCompletionProvider");
  }
  return context;
}
