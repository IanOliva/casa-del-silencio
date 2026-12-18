const CLAVE_STORAGE = "cds.reservas.v1";

export class ErrorAlmacenamiento extends Error {
  constructor(mensaje = "No se pudo acceder al almacenamiento de reservas.") {
    super(mensaje);
    this.name = "ErrorAlmacenamiento";
  }
}

// Repositorio de reservas sobre Web Storage.
// Es el unico punto que conoce el medio de persistencia: para pasar a un
// backend real se reemplaza por otro objeto con la misma interfaz
// (listar / guardar) sin tocar el servicio ni la UI.
export function createReservasRepository(storage = globalThis.localStorage) {
  const listar = () => {
    try {
      const crudo = storage.getItem(CLAVE_STORAGE);
      const datos = crudo ? JSON.parse(crudo) : [];
      return Array.isArray(datos) ? datos : [];
    } catch {
      // Storage no disponible o contenido corrupto: se parte de una lista vacia.
      return [];
    }
  };

  const guardar = (reserva) => {
    try {
      storage.setItem(CLAVE_STORAGE, JSON.stringify([...listar(), reserva]));
    } catch {
      throw new ErrorAlmacenamiento();
    }
    return reserva;
  };

  return { listar, guardar };
}
