// Reglas de negocio configurables. Los valores son de ejemplo: ajustarlos
// a la operacion real del local antes de salir a produccion.
export const CONFIG_NEGOCIO = {
  apertura: "14:00",
  cierre: "23:00",
  // Tiempo entre el fin de un turno y el inicio del siguiente (reseteo de la sala).
  descansoEntreTurnosMin: 30,
  // Antelacion minima para reservar, medida desde el inicio del turno.
  anticipacionMinimaMin: 120,
  diasMaximosAdelante: 60,
  // 0 = domingo ... 6 = sabado. Ejemplo: [1] cierra los lunes.
  diasCerrados: [],
  moneda: "ARS",
};
