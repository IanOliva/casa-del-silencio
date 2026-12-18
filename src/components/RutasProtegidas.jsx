import { Navigate, Outlet } from "react-router-dom";
import { useBooking } from "../hooks/useBooking.js";

// Cada guard exige el paso previo del flujo y, si falta, redirige a donde se completa.

export function RequiereCliente() {
  const { cliente } = useBooking();
  return cliente ? <Outlet /> : <Navigate to="/" replace />;
}

export function RequiereTour() {
  const { tourSeleccionado } = useBooking();
  return tourSeleccionado ? <Outlet /> : <Navigate to="/tours" replace />;
}

export function RequiereReservaConfirmada() {
  const { reservaConfirmada } = useBooking();
  return reservaConfirmada ? <Outlet /> : <Navigate to="/tours" replace />;
}
