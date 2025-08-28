/**
 * Root Layout Component
 * 
 * This component provides the consistent layout structure for the entire application.
 * It includes:
 * - A sticky header with navigation links
 * - The main content area where child routes are rendered
 * - Consistent styling and branding across all pages
 * - Responsive design with proper spacing and layout
 * 
 * The layout uses the zoo's custom color scheme and typography defined in the CSS.
 * All pages are wrapped in this layout to ensure consistent UI/UX.
 */

import { Link, Outlet } from "react-router-dom";
import GlobalCompletionAlert from "../components/GlobalCompletionAlert";
import WelcomeAlert from "../components/WelcomeAlert";
import PWAInstallPrompt from "../components/PWAInstallPrompt";

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-zoo-yellow font-zoo text-zoo-accent">
      {/* Sticky header with navigation */}
      <header className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo and brand */}
          <Link to="/" className="text-1xl xs:text-2xl font-extrabold text-zoo-accent flex items-center gap-2">
            Sebbes Zoo
            <img src="./bucket.png" alt="Bucket" className="w-10 h-10" />
          </Link>
          {/* Navigation menu */}
          <nav className="flex items-center gap-2">
            <Link to="/" className="px-3 py-2 rounded-lg hover:bg-zoo-turquoise/30 transition">Start</Link>
            <Link to="/animals" className="px-3 py-2 rounded-lg hover:bg-zoo-turquoise/30 transition">Djuren</Link>
          </nav>
        </div>
      </header>
      
      {/* Main content area */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="rounded-2xl bg-white/60 backdrop-blur shadow-md p-6">
          <Outlet />
        </div>
      </main>
      
      {/* Global Completion Alert - Shows from anywhere in the app */}
      <GlobalCompletionAlert />
      
      {/* Welcome Alert - Shows to first-time visitors */}
      <WelcomeAlert />
      
      {/* PWA Install Prompt - Shows when app can be installed */}
      <PWAInstallPrompt />
    </div>
  );
} 