// Las fechas se manejan como "YYYY-MM-DD" y las horas como "HH:MM" en hora local,
// para evitar los corrimientos de zona horaria de Date.parse con strings ISO.

const pad = (n) => String(n).padStart(2, "0");

export const aFechaISO = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const esFechaISO = (valor) => {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const [anio, mes, dia] = valor.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return (
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia
  );
};

export const esHoraHHMM = (valor) =>
  typeof valor === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(valor);

export const horaAMinutos = (hora) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

export const minutosAHora = (minutos) =>
  `${pad(Math.floor(minutos / 60))}:${pad(minutos % 60)}`;

export const fechaISOADate = (fecha, hora = "00:00") => {
  const [anio, mes, dia] = fecha.split("-").map(Number);
  const [h, m] = hora.split(":").map(Number);
  return new Date(anio, mes - 1, dia, h, m);
};

export const sumarDias = (fecha, dias) => {
  const date = fechaISOADate(fecha);
  date.setDate(date.getDate() + dias);
  return aFechaISO(date);
};
