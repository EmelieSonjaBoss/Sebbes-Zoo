import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div>
      <h1>Sebbes Zoo!</h1>
      <Link to="/animals">Se djuren</Link>
    </div>
  );
}

function Animals() {
  return <div>Här kommer djuren synas</div>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animals" element={<Animals />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
