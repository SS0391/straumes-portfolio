import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Forside(Hero)</h1>} />
        <Route path="/" element={<h1>Mine Prosjekter</h1>} />
        <Route path="/" element={<h1>Fakta om meg</h1>} />
        <Route path="/" element={<h1>Kontakt meg</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
