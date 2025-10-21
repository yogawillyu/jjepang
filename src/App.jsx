import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Belajar from "./pages/Belajar";
import Kuis from "./pages/Kuis";
import Leaderboard from "./pages/Leaderboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* sekarang Navbar di dalam BrowserRouter */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/belajar" element={<Belajar />} />
        <Route path="/kuis" element={<Kuis />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
