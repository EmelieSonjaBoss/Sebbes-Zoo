/**
 * Love Meter Component
 * 
 * Displays a love meter progress bar and love button for animals.
 * Includes random biting mechanics and 4-step progression system.
 */

import { useState } from "react";
import { useLove } from "../contexts/LoveContext";
import { createPortal } from "react-dom";
import AlertWindow from "./AlertWindow";
import { playSound } from "../utils/playSound";

interface LoveMeterProps {
  animalId: number;
  animalName: string;
}

export default function LoveMeter({ animalId, animalName }: LoveMeterProps) {
  // Get all the love-related functions from our context
  const { giveLove, getLovePercentage, isLoveFull } = useLove();
  
  // State for showing bite alerts when animals get feisty
  const [showBiteAlert, setShowBiteAlert] = useState(false);
  const [biteMessage, setBiteMessage] = useState("");

  // Calculate how much love this animal has
  const lovePercentage = getLovePercentage(animalId);
  const isFull = isLoveFull(animalId);

  const handleGiveLove = () => {
    if (isFull) return;

    const result = giveLove(animalId);
    
    if (result.bitten) {
      // Play ouchie sound when bitten
      playSound("./ouchie.mp3", 0.5);
      
      // Check if it's a serious bite (30% chance - animals can be unpredictable!)
      const isSeriousBite = Math.random() < 0.3;
      
      if (isSeriousBite) {
        // Serious bite - ambulance needed!
        setBiteMessage(`${animalName} bet dig allvarligt! Du behöver akutvård!`);
      } else {
        // Regular bite
        setBiteMessage(`${animalName} bet dig! Ouch!`);
      }
      
      setShowBiteAlert(true);
    } else {
      // Play happy ping sound when love is given successfully
      playSound("./happy-ping.mp3", 0.3);
    }
  };

  const getProgressBarColor = () => {
    if (lovePercentage >= 75) return "bg-red-500"; // Full love
    if (lovePercentage >= 50) return "bg-pink-500"; // High love
    if (lovePercentage >= 25) return "bg-orange-400"; // Medium love
    return "bg-yellow-400"; // Low love
  };



  return (
    <div className="px-6 py-4">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="mx-auto block w-3/4 bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ease-out ${getProgressBarColor()}`}
            style={{ width: `${lovePercentage}%` }}
          />
        </div>
      </div>

      {/* Love Button */}
      <button
        onClick={handleGiveLove}
        disabled={isFull}
        className={` mx-auto block text-xs xs:text-lg px-6 py-3 rounded-4xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 ${
          isFull 
            ? "bg-neutral-400 text-white hover:bg-neutral-500/90 cursor-not-allowed" 
            : "bg-pink-500 text-white hover:bg-pink-600/90"
        }`}
        title={isFull ? `${animalName} älskar dig redan!` : `Ge kärlek till ${animalName}`}
      >
        {isFull ? "Full av kärlek" : "Ge kärlek"}
      </button>

      {/* Bite Alert - Using Reusable AlertWindow Component */}
      <AlertWindow
        isVisible={showBiteAlert}
        onClose={() => setShowBiteAlert(false)}
        icon={
          biteMessage.includes("allvarligt") ? (
            <img src="./ambulance.png" alt="Ambulance" className="w-24 h-24 mx-auto" />
          ) : (
            <img src="./caretaker-sad.png" alt="Sad Caretaker" className="w-24 h-24 mx-auto" />
          )
        }
        title={biteMessage.includes("allvarligt") ? "Akutvård behövs!" : "Ouch!"}
        message={biteMessage}
        autoHide={true}
        autoHideDelay={biteMessage.includes("allvarligt") ? 6000 : 5000}
      />

      {/* Red Flash Effect - Full Viewport */}
      {showBiteAlert && createPortal(
        <div 
          className="fixed top-0 left-0 right-0 bottom-0 w-screen h-screen bg-red-500/40 animate-[fadeInOut1s_6s_ease-in-out] pointer-events-none" 
          style={{ 
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 30
          }}
        />,
        document.body
      )}
    </div>
  );
}
