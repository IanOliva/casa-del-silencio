import { CONFIG_NEGOCIO } from "../config/negocio.js";
import {
  fechaISOADate,
  horaAMinutos,
  minutosAHora,
} from "../utils/fechas.js";

// Horarios de inicio posibles para un tour en una fecha, segun la configuracion del local.
export function generarHorarios(fecha, tour, config = CONFIG_NEGOCIO) {
  const diaSemana = fechaISOADate(fecha).getDay();
  if (config.diasCerrados.includes(diaSemana)) return [];

  const paso = tour.duracionMin + config.descansoEntreTurnosMin;
  const cierre = horaAMinutos(config.cierre);
  const horarios = [];

  for (let inicio = horaAMinutos(config.apertura); inicio + tour.duracionMin <= cierre; inicio += paso) {
    horarios.push(minutosAHora(inicio));
  }
  return horarios;
}

// Un turno ya no se puede reservar si empieza antes de la antelacion minima.
export function turnoYaCerrado(fecha, hora, ahora, config = CONFIG_NEGOCIO) {
  const inicio = fechaISOADate(fecha, hora).getTime();
  return inicio - config.anticipacionMinimaMin * 60_000 < ahora.getTime();
}
