/**
 * Global Completion Alert Component
 * 
 * Shows the completion alert from anywhere in the app when all tasks are completed.
 * Uses the TaskCompletionContext to manage global state.
 */

import React from "react";
import { useTaskCompletion } from "../contexts/TaskCompletionContext";
import AlertWindow from "./AlertWindow";
import { playSound } from "../utils/playSound";

export default function GlobalCompletionAlert() {
  const { showCompletionAlert, setShowCompletionAlert } = useTaskCompletion();

  // Play fanfare sound when the completion alert becomes visible
  React.useEffect(() => {
    if (showCompletionAlert) {
      playSound("/fanfare.mp3", 0.5);
    }
  }, [showCompletionAlert]);

  return (
    <AlertWindow
      isVisible={showCompletionAlert}
      onClose={() => setShowCompletionAlert(false)}
      icon={
        <div className="flex items-center justify-center gap-4">
                                           <img src="/caretaker.png" alt="Happy Caretaker" className="w-20 h-20" />
          <div className="text-4xl">🌟</div>
        </div>
      }
      title="Perfekt jobbat!"
      message="Du har slutfört alla dina uppgifter! Dina djur är glada och nöjda! Kom tillbaka senare när dem har blivit hungriga igen!"
      autoHide={true}
      autoHideDelay={7000}
    />
  );
}
