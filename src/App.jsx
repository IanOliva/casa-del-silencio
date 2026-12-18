import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Tours from "./pages/Tours.jsx";
import TourDetail from "./pages/TourDetail.jsx";
import Confirmacion from "./pages/Confirmacion.jsx";
import Reserva from "./pages/Reserva.jsx";
import NotFound from "./pages/NotFound.jsx";
import {
  RequiereCliente,
  RequiereReservaConfirmada,
  RequiereTour,
} from "./components/RutasProtegidas.jsx";

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />

      <Route element={<RequiereCliente />}>
        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/:id" element={<TourDetail />} />

        <Route element={<RequiereTour />}>
          <Route path="/reserva" element={<Reserva />} />
        </Route>

        <Route element={<RequiereReservaConfirmada />}>
          <Route path="/confirmacion" element={<Confirmacion />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
