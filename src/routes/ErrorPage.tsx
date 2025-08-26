import { isRouteErrorResponse, useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  let title = "Något gick fel";
  let message = "Ett oväntat fel inträffade.";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message = error.data || message;
  }

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center text-center gap-4">
      <h1 className="text-3xl font-bold text-zoo-accent">{title}</h1>
      <p className="opacity-80 text-zoo-accent">{message as string}</p>
      <Link to="/" className="px-4 py-2 rounded bg-zoo-turquoise text-white font-semibold hover:bg-zoo-accent transition-colors">Till startsidan</Link>
    </div>
  );
} 