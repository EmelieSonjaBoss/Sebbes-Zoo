/**
 * Home Page Component
 * 
 * The main landing page of the zoo application that provides an overview
 * of all animals and their current status. This page serves as a dashboard
 * for the zoo keeper to monitor animal well-being.
 * 
 * Features:
 * - Welcome message with zoo branding
 * - Real-time statistics dashboard (total animals, hungry count, soon hungry count)
 * - Miniature animal cards with hunger status indicators
 * - Navigation to the animals page
 * - Auto-updating hunger counts every hour
 * - Responsive grid layout for animal miniatures
 * - Custom image positioning for better face visibility
 * 
 * Game Mechanics:
 * - Animals show hunger status through color-coded borders and badges
 * - Clicking on animal miniatures navigates to their detail pages
 * - Hunger counts update automatically without page refresh
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useFeeding } from "../contexts/FeedingContext";
import { useAnimals } from "../contexts/AnimalsContext";
import { useMedication } from "../contexts/MedicationContext";
import { useLove } from "../contexts/LoveContext";
import { useCleaning } from "../contexts/CleaningContext";
import HungerBadge from "../components/HungerBadge";
import SolidButton from "../components/SolidButton";
import AlertWindow from "../components/AlertWindow";
import { getAnimalImageStyle } from "../utils/imagePositioning";

export default function HomePage() {
  // Get animals data from context
  const { animals, loading, error } = useAnimals();
  const [hungerCounts, setHungerCounts] = useState({ hungry: 0, soon: 0 });
  const [medicationCounts, setMedicationCounts] = useState({ needMedication: 0, wantLove: 0 });
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [showCompletionAlert, setShowCompletionAlert] = useState(false);
  const { getHungerStatus } = useFeeding();
  const { canGiveMedication } = useMedication();
  const { getLoveLevel } = useLove();
  const { getCleaningStatus } = useCleaning();

  // Update hunger counts and force re-render every minute
  // This ensures the dashboard shows real-time information including individual animal status
  useEffect(() => {
    if (animals.length === 0) return;

    const updateEverything = () => {
      // Update the counts
      const hungry = animals.filter(animal => getHungerStatus(animal.id, "home") === "hungry").length;
      const soon = animals.filter(animal => getHungerStatus(animal.id, "home") === "soon").length;
      setHungerCounts({ hungry, soon });
      
      // Calculate medication and love counts
      // For medication: count animals that actually need medicine AND can receive it
      const needMedication = animals.filter(animal => 
        animal.medicine !== "Inga" && canGiveMedication(animal.id)
      ).length;
      const wantLove = animals.filter(animal => getLoveLevel(animal.id) < 2).length;
      setMedicationCounts({ needMedication, wantLove });
      
      // Check if all tasks are completed
      const allClean = animals.every(animal => getCleaningStatus(animal.id, "home") === "clean");
      const allTasksCompleted = hungerCounts.hungry === 0 && needMedication === 0 && allClean;
      
      if (allTasksCompleted && !showCompletionAlert) {
        setShowCompletionAlert(true);
        // Auto-hide after 5 seconds
        setTimeout(() => setShowCompletionAlert(false), 5000);
      }
      
      // Force a re-render by updating a timestamp state
      // This will make all individual animal hunger statuses update automatically
      setLastUpdate(Date.now());
    };

    // Update immediately
    updateEverything();

    // Update every minute (60000 milliseconds) for more responsive hunger status
    const interval = setInterval(updateEverything, 60000);

    return () => clearInterval(interval);
  }, [animals, getHungerStatus, lastUpdate]);

  // Loading state with animated dots
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-zoo-turquoise drop-shadow-sm mb-8">Sebbes Zoo</h1>
        <div className="text-xl text-zoo-turquoise/90 mb-8">Laddar djur...</div>
        {/* Bouncing Dots Animation */}
        <div className="flex items-center gap-4">
          <span className="inline-block h-3 w-3 rounded-full bg-zoo-turquoise animate-bounce" />
          <span className="inline-block h-3 w-3 rounded-full bg-zoo-turquoise/70 animate-bounce [animation-delay:120ms]" />
          <span className="inline-block h-3 w-3 rounded-full bg-zoo-turquoise/50 animate-bounce [animation-delay:240ms]" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-zoo-turquoise drop-shadow-sm mb-8">Sebbes Zoo</h1>
        <div className="text-xl text-red-500 mb-8">Ett fel uppstod: {error}</div>
        <button 
          onClick={() => window.location.reload()} 
          className="px-6 py-3 bg-zoo-turquoise text-white rounded-lg hover:bg-zoo-turquoise/80 transition"
        >
          Försök igen
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-8">
      {/* Page Header with Zoo Branding */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-zoo-turquoise drop-shadow-sm mb-4 flex items-center justify-center gap-4">
        Sebbes Zoo
        <img src="/caretaker.png" alt="Caretaker" className="w-16 md:w-20" />
      </h1>
      <p className="text-xl md:text-2xl text-zoo-turquoise/90 mb-8 text-center max-w-2xl">
        Välkommen till zoo:t! Håll dina djur mätta och glada.
      </p>

      {/* Game Statistics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 w-full max-w-2xl">
        <div className="bg-white/70 backdrop-blur rounded-xl p-4 text-center border border-zoo-turquoise/40">
          <div className="text-2xl font-bold text-zoo-turquoise">{animals.length}</div>
          <div className="text-sm text-zoo-turquoise/70">Totalt djur</div>
        </div>
        <div className="bg-white/70 backdrop-blur rounded-xl p-4 text-center border border-zoo-turquoise/40">
          <div className="text-2xl font-bold text-red-500">{hungerCounts.hungry}</div>
          <div className="text-sm text-zoo-turquoise/70">Behöver mat</div>
        </div>
        <div className="bg-white/70 backdrop-blur rounded-xl p-4 text-center border border-zoo-turquoise/40">
          <div className="text-2xl font-bold text-yellow-500">{hungerCounts.soon}</div>
          <div className="text-sm text-zoo-turquoise/70">Snart hungriga</div>
        </div>
      </div>

      {/* Additional Status Dashboard */}
      <div className="grid grid-cols-2 gap-4 mb-8 w-full max-w-xl">
        <div className="bg-white/70 backdrop-blur rounded-xl p-4 text-center border border-zoo-turquoise/40">
          <div className="text-xl font-bold text-purple-500">{medicationCounts.needMedication}</div>
          <div className="text-sm text-zoo-turquoise/70">Behöver medicin</div>
        </div>
        <div className="bg-white/70 backdrop-blur rounded-xl p-4 text-center border border-zoo-turquoise/40">
          <div className="text-xl font-bold text-pink-500">{medicationCounts.wantLove}</div>
          <div className="text-sm text-zoo-turquoise/70">Vill ha kärlek</div>
        </div>
      </div>

      {/* Game Navigation Button */}
      <SolidButton to="/animals" variant="primary" className="mb-8 text-xl px-8 py-4">
        Till inhägnaderna
      </SolidButton>



      {/* Animal Status Dashboard - Miniature Cards */}
      <div className="w-full max-w-6xl">
        <h2 className="text-2xl font-bold text-zoo-turquoise mb-6 text-center">Djurens Status</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4">
          {animals.map(animal => (
            <Link
              key={animal.id}
              to={`/animals/${animal.id}`}
              className="bg-white/70 backdrop-blur rounded-xl p-3 border border-zoo-turquoise/40 hover:shadow-md transition group relative hover:scale-105"
            >
              <div className="relative mb-2">
                <img
                  src={animal.imageUrl}
                  alt={animal.name}
                  width={60}
                  height={60}
                  className="rounded-full border-2 border-zoo-turquoise/60 object-cover aspect-square bg-white mx-auto group-hover:scale-110 transition"
                  style={getAnimalImageStyle(animal.id)}
                  onError={e => {
                    (e.currentTarget as HTMLImageElement).src = "/fallback-image.jpg";
                  }}
                />
                <HungerBadge status={getHungerStatus(animal.id, "home")} />
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-zoo-turquoise truncate">{animal.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Completion Alert - Using Reusable AlertWindow Component */}
      <AlertWindow
        isVisible={showCompletionAlert}
        onClose={() => setShowCompletionAlert(false)}
        icon={
          <div className="flex items-center justify-center gap-4">
            <img src="/caretaker.png" alt="Happy Caretaker" className="w-20 h-20" />
            <div className="text-4xl">⭐</div>
          </div>
        }
        title="Perfekt jobbat! 🎉"
        message="Du har slutfört alla dina uppgifter! Dina djur är glada och nöjda! ✨"
        buttonText="Fantastiskt! 🎊"
        autoHide={true}
        autoHideDelay={5000}
      />
    </div>
  );
} 