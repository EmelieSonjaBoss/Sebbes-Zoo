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
import { fetchAnimals, type AnimalListItem } from "../services/animals";
import { useFeeding } from "../contexts/FeedingContext";
import HungerBadge from "../components/HungerBadge";
import SolidButton from "../components/SolidButton";
import { getAnimalImageStyle } from "../utils/imagePositioning";

export default function HomePage() {
  // State for animals data and loading status
  const [animals, setAnimals] = useState<AnimalListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [hungerCounts, setHungerCounts] = useState({ hungry: 0, soon: 0 });
  const { getHungerStatus } = useFeeding();

  // Fetch animals data on component mount
  useEffect(() => {
    fetchAnimals()
      .then(data => {
        setAnimals(data);
      })
      .catch(error => {
        console.error("Error fetching animals:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  // Update hunger counts every hour (and on mount)
  // This ensures the dashboard shows real-time information
  useEffect(() => {
    if (animals.length === 0) return;

    const updateCounts = () => {
      const hungry = animals.filter(animal => getHungerStatus(animal.id, "home") === "hungry").length;
      const soon = animals.filter(animal => getHungerStatus(animal.id, "home") === "soon").length;
      setHungerCounts({ hungry, soon });
    };

    // Update immediately
    updateCounts();

    // Update every hour (3600000 milliseconds)
    const interval = setInterval(updateCounts, 3600000);

    return () => clearInterval(interval);
  }, [animals, getHungerStatus]);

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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 w-full max-w-2xl">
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
    </div>
  );
} 