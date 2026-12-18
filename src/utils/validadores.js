import { esFechaISO, esHoraHHMM } from "./fechas.js";

const LIMITES = { nombreMin: 2, nombreMax: 60, emailMax: 254 };

// Letras (incluye acentos y enie), espacios, apostrofe, punto y guion.
const REGEX_NOMBRE = /^[\p{L}][\p{L}\s'.-]*$/u;
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const normalizarNombre = (nombre = "") => nombre.trim().replace(/\s+/g, " ");
export const normalizarEmail = (email = "") => email.trim().toLowerCase();

export function validarCliente({ nombre = "", email = "" } = {}) {
  const errores = {};
  const nombreLimpio = normalizarNombre(nombre);
  const emailLimpio = normalizarEmail(email);

  if (nombreLimpio.length < LIMITES.nombreMin) {
    errores.nombre = `El nombre debe tener al menos ${LIMITES.nombreMin} caracteres.`;
  } else if (nombreLimpio.length > LIMITES.nombreMax) {
    errores.nombre = `El nombre no puede superar los ${LIMITES.nombreMax} caracteres.`;
  } else if (!REGEX_NOMBRE.test(nombreLimpio)) {
    errores.nombre = "El nombre solo puede contener letras, espacios, apóstrofes, puntos y guiones.";
  }

  if (!emailLimpio) {
    errores.email = "Ingresá tu email.";
  } else if (emailLimpio.length > LIMITES.emailMax || !REGEX_EMAIL.test(emailLimpio)) {
    errores.email = "Ingresá un email válido.";
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores,
    datos: { nombre: nombreLimpio, email: emailLimpio },
  };
}

export function validarJugadores(jugadores, tour) {
  if (!Number.isInteger(jugadores)) return "Indicá la cantidad de jugadores.";
  if (jugadores < tour.jugadoresMin || jugadores > tour.jugadoresMax) {
    return `Este tour admite entre ${tour.jugadoresMin} y ${tour.jugadoresMax} jugadores.`;
  }
  return null;
}

export function validarTurno({ fecha, hora }) {
  if (!esFechaISO(fecha)) return "Seleccioná una fecha válida.";
  if (!esHoraHHMM(hora)) return "Seleccioná un horario válido.";
  return null;
}
