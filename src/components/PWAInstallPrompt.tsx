/**
 * PWA Install Prompt Component
 * 
 * Shows a prompt to install the app on the user's device
 * when the app meets PWA criteria.
 */

import { useState, useEffect } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      // User accepted the install prompt
    } else {
      // User dismissed the install prompt
    }

    // Clear the deferredPrompt
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
  };

  if (!showInstallPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white rounded-xl shadow-2xl border-2 border-zoo-turquoise p-4 z-50">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
                                           <img src="/bucket.png" alt="Zoo Bucket" className="w-12 h-12" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-zoo-accent mb-1">
            Installera Sebbes Zoo
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            Lägg till appen på din hemskärm för snabb åtkomst!
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleInstallClick}
              className="px-4 py-2 bg-zoo-turquoise text-white rounded-lg hover:bg-zoo-turquoise/90 transition font-medium text-sm"
            >
              Installera
            </button>
            <button
              onClick={handleDismiss}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium text-sm"
            >
              Senare
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
