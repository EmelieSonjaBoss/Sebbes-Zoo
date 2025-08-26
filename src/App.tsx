import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import AnimalsList from "./components/AnimalsList";
import AnimalDetail from "./components/AnimalDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animals" element={<AnimalsList />} />
        <Route path="/animals/:id" element={<AnimalDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
