import { useContext } from "react";
import { BookingContext } from "../context/BookingContext.js";

export function useBooking() {
  const contexto = useContext(BookingContext);
  if (!contexto) {
    throw new Error("useBooking debe usarse dentro de un BookingProvider");
  }
  return contexto;
}
