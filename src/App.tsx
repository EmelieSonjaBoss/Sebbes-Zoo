import { RouterProvider } from "react-router-dom";
import { router } from "./Router";
import { FeedingProvider } from "./contexts/FeedingContext";

function App() {
  return (
    <FeedingProvider>
      <RouterProvider router={router} />
    </FeedingProvider>
  );
}

export default App;
