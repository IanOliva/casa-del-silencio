import { useCallback, useEffect, useMemo, useState } from "react";
import { BookingContext } from "./BookingContext.js";
import { obtenerTourPorId } from "../data/tours.js";

const CLAVE_STORAGE = "cds.booking.v1";

const ESTADO_INICIAL = {
  cliente: null,
  tourId: null,
  turno: null,
  reservaConfirmada: null,
};

// El flujo de reserva vive en sessionStorage: sobrevive a un F5 pero se pierde
// al cerrar la pestana, lo que limita el tiempo que se conservan los datos personales.
const leerEstado = () => {
  try {
    const crudo = globalThis.sessionStorage?.getItem(CLAVE_STORAGE);
    const datos = crudo ? JSON.parse(crudo) : null;
    return datos && typeof datos === "object" ? { ...ESTADO_INICIAL, ...datos } : ESTADO_INICIAL;
  } catch {
    return ESTADO_INICIAL;
  }
};

export function BookingProvider({ children }) {
  const [estado, setEstado] = useState(leerEstado);

  useEffect(() => {
    try {
      globalThis.sessionStorage?.setItem(CLAVE_STORAGE, JSON.stringify(estado));
    } catch {
      // Sin storage disponible la app sigue funcionando, solo que sin persistencia.
    }
  }, [estado]);

  const actualizar = useCallback(
    (cambios) => setEstado((previo) => ({ ...previo, ...cambios })),
    []
  );

  const value = useMemo(
    () => ({
      cliente: estado.cliente,
      setCliente: (cliente) => actualizar({ cliente }),
      tourSeleccionado: obtenerTourPorId(estado.tourId),
      setTourSeleccionado: (tour) => actualizar({ tourId: tour?.id ?? null }),
      turnoSeleccionado: estado.turno,
      setTurnoSeleccionado: (turno) => actualizar({ turno }),
      reservaConfirmada: estado.reservaConfirmada,
      setReservaConfirmada: (reserva) => actualizar({ reservaConfirmada: reserva }),
      // Conserva al cliente para encadenar otra reserva.
      nuevaReserva: () => actualizar({ tourId: null, turno: null, reservaConfirmada: null }),
      reiniciar: () => setEstado(ESTADO_INICIAL),
    }),
    [estado, actualizar]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
