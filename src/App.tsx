/**
 * Main App Component
 * 
 * This is the root component that sets up the application's context providers
 * and renders the router. It wraps the entire app with:
 * - CleaningProvider: Manages cleaning state for animal enclosures
 * - FeedingProvider: Manages feeding state and hunger tracking
 * - RouterProvider: Handles all routing and navigation
 * 
 * The providers are nested to ensure proper context availability throughout the app.
 */

import { RouterProvider } from "react-router-dom";
import { router } from "./Router";
import { FeedingProvider } from "./contexts/FeedingContext";
import { CleaningProvider } from "./contexts/CleaningContext";
import { AnimalsProvider } from "./contexts/AnimalsContext";
import { MedicationProvider } from "./contexts/MedicationContext";
import { LoveProvider } from "./contexts/LoveContext";
import { TaskCompletionProvider } from "./contexts/TaskCompletionContext";
import { WelcomeProvider } from "./contexts/WelcomeContext";

function App() {
  return (
    <AnimalsProvider>
      <CleaningProvider>
        <FeedingProvider>
          <MedicationProvider>
            <LoveProvider>
              <TaskCompletionProvider>
                <WelcomeProvider>
                  <RouterProvider router={router} />
                </WelcomeProvider>
              </TaskCompletionProvider>
            </LoveProvider>
          </MedicationProvider>
        </FeedingProvider>
      </CleaningProvider>
    </AnimalsProvider>
  );
}

export default App;
