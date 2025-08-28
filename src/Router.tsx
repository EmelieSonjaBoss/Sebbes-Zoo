/**
 * Application Router Configuration
 * 
 * This file defines all the routes for the zoo application using React Router v6.
 * The router is configured with:
 * - A root layout that wraps all pages
 * - Error handling with a dedicated error page
 * - Nested routing for the animals section
 * - Proper TypeScript typing for route parameters
 * 
 * Route Structure:
 * / - Home page (index route)
 * /animals - Animals list page
 * /animals/:id - Individual animal detail page
 * 
 * Note: Using HashRouter for GitHub Pages compatibility
 */

import { createHashRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import ErrorPage from "./routes/ErrorPage";
import HomePage from "./pages/HomePage";
import AnimalsPage from "./pages/AnimalsPage";
import AnimalDetailPage from "./pages/AnimalDetailPage";

export const router = createHashRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "animals", element: <AnimalsPage /> },
      { path: "animals/:id", element: <AnimalDetailPage /> },
    ],
  },
]); 