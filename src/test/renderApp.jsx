import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App.jsx";
import { BookingProvider } from "../context/BookingProvider.jsx";

// Renderiza la app completa (rutas + guards + provider) en una ruta inicial.
export function renderApp(ruta = "/") {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <BookingProvider>
        <App />
      </BookingProvider>
    </MemoryRouter>
  );
}
