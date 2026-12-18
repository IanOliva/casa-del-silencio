import { describe, it, expect } from "vitest";
import { generarHorarios, turnoYaCerrado } from "./turnos.js";

const config = {
  apertura: "14:00",
  cierre: "23:00",
  descansoEntreTurnosMin: 30,
  anticipacionMinimaMin: 120,
  diasMaximosAdelante: 60,
  diasCerrados: [],
  moneda: "ARS",
};

describe("generarHorarios", () => {
  it("genera turnos de 60 minutos con 30 de descanso", () => {
    expect(generarHorarios("2026-12-21", { duracionMin: 60 }, config)).toEqual([
      "14:00", "15:30", "17:00", "18:30", "20:00", "21:30",
    ]);
  });

  it("no genera un turno que termine despues del cierre", () => {
    const horarios = generarHorarios("2026-12-21", { duracionMin: 90 }, config);
    expect(horarios).toEqual(["14:00", "16:00", "18:00", "20:00"]);
  });

  it("devuelve una lista vacia en dias cerrados", () => {
    // 2026-12-21 es lunes (getDay() === 1).
    const cerrado = { ...config, diasCerrados: [1] };
    expect(generarHorarios("2026-12-21", { duracionMin: 60 }, cerrado)).toEqual([]);
  });
});

describe("turnoYaCerrado", () => {
  const ahora = new Date(2026, 11, 18, 12, 0);

  it("cierra turnos que empiezan antes de la antelacion minima", () => {
    expect(turnoYaCerrado("2026-12-18", "13:00", ahora, config)).toBe(true);
    expect(turnoYaCerrado("2026-12-17", "20:00", ahora, config)).toBe(true);
  });

  it("deja abierto un turno justo en el limite de antelacion", () => {
    expect(turnoYaCerrado("2026-12-18", "14:00", ahora, config)).toBe(false);
  });
});
