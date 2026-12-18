import { describe, it, expect } from "vitest";
import {
  aFechaISO,
  esFechaISO,
  esHoraHHMM,
  horaAMinutos,
  minutosAHora,
  sumarDias,
} from "./fechas.js";

describe("fechas", () => {
  it("formatea una fecha local sin corrimiento de zona horaria", () => {
    expect(aFechaISO(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });

  it("valida fechas reales y descarta inexistentes", () => {
    expect(esFechaISO("2026-02-28")).toBe(true);
    expect(esFechaISO("2026-02-30")).toBe(false);
    expect(esFechaISO("26-02-28")).toBe(false);
    expect(esFechaISO(null)).toBe(false);
  });

  it("valida horas HH:MM", () => {
    expect(esHoraHHMM("09:30")).toBe(true);
    expect(esHoraHHMM("24:00")).toBe(false);
    expect(esHoraHHMM("9:30")).toBe(false);
  });

  it("convierte entre hora y minutos", () => {
    expect(horaAMinutos("14:30")).toBe(870);
    expect(minutosAHora(870)).toBe("14:30");
  });

  it("suma dias cruzando fin de mes y de anio", () => {
    expect(sumarDias("2026-12-31", 1)).toBe("2027-01-01");
    expect(sumarDias("2026-02-27", 2)).toBe("2026-03-01");
  });
});
