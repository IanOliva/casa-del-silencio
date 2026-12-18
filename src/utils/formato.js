import { fechaISOADate } from "./fechas.js";

export const formatearMoneda = (valor, moneda = "ARS") =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: moneda,
    maximumFractionDigits: 0,
  }).format(valor);

export const formatearFechaLarga = (fecha) =>
  new Intl.DateTimeFormat("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(fechaISOADate(fecha));
