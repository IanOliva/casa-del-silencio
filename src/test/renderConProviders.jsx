import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { BookingProvider } from "../context/BookingProvider.jsx";

// Renderiza un componente con router en memoria y el provider de la reserva.
export function renderConProviders(ui, { ruta = "/" } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <BookingProvider>{ui}</BookingProvider>
    </MemoryRouter>
  );
}
