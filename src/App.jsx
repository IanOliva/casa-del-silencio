import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Tours from "./pages/Tours.jsx";
import TourDetail from "./pages/TourDetail.jsx";
import Confirmacion from "./pages/Confirmacion.jsx";
import Reserva from "./pages/Reserva.jsx";

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/tours" element={<Tours />} />
      <Route path="/tours/:id" element={<TourDetail />} />
      <Route path="/confirmacion" element={<Confirmacion />} />
      <Route path="/reserva" element={<Reserva />} />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}

export default App;
