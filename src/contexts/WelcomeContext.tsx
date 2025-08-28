/**
 * Welcome Context
 * 
 * Manages the welcome alert that shows to first-time visitors
 * or users who have cleared their localStorage.
 */

import React, { createContext, useContext, useEffect, useState } from "react";

interface WelcomeContextType {
  showWelcomeAlert: boolean;
  setShowWelcomeAlert: (show: boolean) => void;
  hasSeenWelcome: boolean;
  handleWelcomeClose: () => void;
}

const WelcomeContext = createContext<WelcomeContextType | undefined>(undefined);

export function WelcomeProvider({ children }: { children: React.ReactNode }) {
  const [showWelcomeAlert, setShowWelcomeAlert] = useState(false);
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);

  // Check if user has seen welcome message on mount
  useEffect(() => {
    const welcomeSeen = localStorage.getItem("zoo-welcome-seen");
    
    if (!welcomeSeen) {
      // First time visitor or localStorage cleared
      setShowWelcomeAlert(true);
      setHasSeenWelcome(false);
    } else {
      setHasSeenWelcome(true);
    }
  }, []);

  // Mark welcome as seen and save to localStorage
  const handleWelcomeClose = () => {
    setShowWelcomeAlert(false);
    setHasSeenWelcome(true);
    localStorage.setItem("zoo-welcome-seen", "true");
  };

  const contextValue: WelcomeContextType = {
    showWelcomeAlert,
    setShowWelcomeAlert,
    hasSeenWelcome,
    handleWelcomeClose
  };

  return (
    <WelcomeContext.Provider value={contextValue}>
      {children}
    </WelcomeContext.Provider>
  );
}

export function useWelcome() {
  const context = useContext(WelcomeContext);
  if (context === undefined) {
    throw new Error("useWelcome must be used within a WelcomeProvider");
  }
  return context;
}
