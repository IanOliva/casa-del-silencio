import { CONFIG_NEGOCIO } from "../config/negocio.js";
import { obtenerTourPorId } from "../data/tours.js";
import { aFechaISO, sumarDias } from "../utils/fechas.js";
import {
  validarCliente,
  validarJugadores,
  validarTurno,
} from "../utils/validadores.js";
import { generarHorarios, turnoYaCerrado } from "./turnos.js";
import { ErrorAlmacenamiento } from "./reservasRepository.js";

// Sin 0/O ni 1/I para que el codigo sea facil de dictar o leer.
const ALFABETO_CODIGO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generarCodigo(longitud = 6, cripto = globalThis.crypto) {
  const bytes = cripto.getRandomValues(new Uint8Array(longitud));
  const sufijo = Array.from(bytes, (b) => ALFABETO_CODIGO[b % ALFABETO_CODIGO.length]).join("");
  return `CDS-${sufijo}`;
}

export const CODIGOS_ERROR = {
  VALIDACION: "VALIDACION",
  TURNO_NO_DISPONIBLE: "TURNO_NO_DISPONIBLE",
  ERROR_ALMACENAMIENTO: "ERROR_ALMACENAMIENTO",
};

const fallo = (codigo, errores) => ({ ok: false, codigo, errores });

export function createReservasService({
  repository,
  config = CONFIG_NEGOCIO,
  ahora = () => new Date(),
  generarId = generarCodigo,
}) {
  const estaOcupado = (tourId, fecha, hora) =>
    repository
      .listar()
      .some(
        (r) =>
          r.estado === "confirmada" &&
          r.tourId === tourId &&
          r.fecha === fecha &&
          r.hora === hora
      );

  // Turnos de un tour en una fecha, con su estado de disponibilidad.
  function listarTurnos(tourId, fecha) {
    const tour = obtenerTourPorId(tourId);
    if (!tour) return [];
    const ahoraActual = ahora();

    return generarHorarios(fecha, tour, config).map((hora) => {
      let motivo = null;
      if (turnoYaCerrado(fecha, hora, ahoraActual, config)) motivo = "cerrado";
      else if (estaOcupado(tour.id, fecha, hora)) motivo = "ocupado";
      return { hora, disponible: motivo === null, motivo };
    });
  }

  function rangoFechas() {
    const hoy = aFechaISO(ahora());
    return { minima: hoy, maxima: sumarDias(hoy, config.diasMaximosAdelante) };
  }

  function crearReserva({ cliente, tourId, fecha, hora, jugadores }) {
    const tour = obtenerTourPorId(tourId);
    if (!tour) return fallo(CODIGOS_ERROR.VALIDACION, { tour: "El tour seleccionado no existe." });

    const errores = {};
    const validacionCliente = validarCliente(cliente);
    Object.assign(errores, validacionCliente.errores);

    const errorJugadores = validarJugadores(jugadores, tour);
    if (errorJugadores) errores.jugadores = errorJugadores;

    const errorTurno = validarTurno({ fecha, hora });
    if (errorTurno) errores.turno = errorTurno;

    if (Object.keys(errores).length > 0) return fallo(CODIGOS_ERROR.VALIDACION, errores);

    const { minima, maxima } = rangoFechas();
    if (fecha < minima || fecha > maxima) {
      return fallo(CODIGOS_ERROR.VALIDACION, { turno: "La fecha elegida está fuera del rango reservable." });
    }

    // Se revalida contra la grilla real: no se confia en lo que muestre la UI.
    const turno = listarTurnos(tour.id, fecha).find((t) => t.hora === hora);
    if (!turno || !turno.disponible) {
      return fallo(CODIGOS_ERROR.TURNO_NO_DISPONIBLE, {
        turno: "El turno elegido ya no está disponible. Elegí otro horario.",
      });
    }

    const reserva = {
      id: generarId(),
      cliente: validacionCliente.datos,
      tourId: tour.id,
      fecha,
      hora,
      jugadores,
      total: tour.precioPorPersona * jugadores,
      moneda: config.moneda,
      estado: "confirmada",
      creadaEn: ahora().toISOString(),
    };

    try {
      repository.guardar(reserva);
    } catch (error) {
      if (error instanceof ErrorAlmacenamiento) {
        return fallo(CODIGOS_ERROR.ERROR_ALMACENAMIENTO, { general: error.message });
      }
      throw error;
    }
    return { ok: true, reserva };
  }

  return { listarTurnos, rangoFechas, crearReserva };
}
