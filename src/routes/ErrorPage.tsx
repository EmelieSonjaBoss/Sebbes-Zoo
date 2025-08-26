/**
 * Error Page Component
 * 
 * This component handles routing errors and displays user-friendly error messages.
 * It can handle both HTTP route errors and general application errors.
 * 
 * Features:
 * - Displays appropriate error titles and messages
 * - Provides a way back to the home page
 * - Uses consistent styling with the rest of the application
 * - Handles different types of route errors gracefully
 */

import { isRouteErrorResponse, useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  let title = "Något gick fel";
  let message = "Ett oväntat fel inträffade.";

  // Handle React Router specific errors
  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message = error.data || message;
  }

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4">
      <h1 className="text-3xl font-bold text-zoo-accent">{title}</h1>
      <p className="opacity-80 text-zoo-accent">{message as string}</p>
      {/* Navigation back to home */}
      <Link to="/" className="px-4 py-2 rounded bg-zoo-turquoise text-white font-semibold hover:bg-zoo-accent transition-colors">
        Till startsidan
      </Link>
    </div>
  );
} 