import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import ErrorPage from "./routes/ErrorPage";
import HomePage from "./pages/HomePage";
import AnimalsPage from "./pages/AnimalsPage";
import AnimalDetailPage from "./pages/AnimalDetailPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "animals",
        children: [
          { index: true, element: <AnimalsPage /> },
          { path: ":id", element: <AnimalDetailPage /> },
        ],
      },
    ],
  },
]); 