import { createContext, useState } from "react";

export const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [cliente, setCliente] = useState(null);
  const [tourSeleccionado, setTourSeleccionado] = useState(null);
  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);

  return (
    <BookingContext.Provider
      value={{
        cliente, setCliente,
        tourSeleccionado, setTourSeleccionado,
        turnoSeleccionado, setTurnoSeleccionado
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
