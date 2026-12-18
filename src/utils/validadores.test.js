import { describe, it, expect } from "vitest";
import { validarCliente, validarJugadores, validarTurno } from "./validadores.js";

describe("validarCliente", () => {
  it("acepta datos validos y los normaliza", () => {
    const r = validarCliente({ nombre: "  María   José ", email: " Maria@Mail.COM " });
    expect(r.valido).toBe(true);
    expect(r.datos).toEqual({ nombre: "María José", email: "maria@mail.com" });
  });

  it("acepta apostrofes y guiones en el nombre", () => {
    expect(validarCliente({ nombre: "O'Connor-Díaz", email: "a@b.co" }).valido).toBe(true);
  });

  it.each([
    ["vacio", ""],
    ["una letra", "A"],
    ["con numeros", "Ana123"],
    ["con etiquetas html", "<script>alert(1)</script>"],
    ["demasiado largo", "a".repeat(61)],
  ])("rechaza un nombre %s", (_caso, nombre) => {
    const r = validarCliente({ nombre, email: "a@b.co" });
    expect(r.valido).toBe(false);
    expect(r.errores.nombre).toBeDefined();
  });

  it.each(["", "sin-arroba", "a@b", "a b@c.com", "@c.com"])(
    "rechaza el email %j",
    (email) => {
      const r = validarCliente({ nombre: "Ana", email });
      expect(r.valido).toBe(false);
      expect(r.errores.email).toBeDefined();
    }
  );

  it("no falla con entrada indefinida", () => {
    expect(validarCliente().valido).toBe(false);
  });
});

describe("validarJugadores", () => {
  const tour = { jugadoresMin: 2, jugadoresMax: 6 };

  it("acepta los limites del rango", () => {
    expect(validarJugadores(2, tour)).toBeNull();
    expect(validarJugadores(6, tour)).toBeNull();
  });

  it.each([1, 7, 2.5, NaN, "3", null])("rechaza %j", (valor) => {
    expect(validarJugadores(valor, tour)).toEqual(expect.any(String));
  });
});

describe("validarTurno", () => {
  it("acepta fecha y hora validas", () => {
    expect(validarTurno({ fecha: "2026-12-20", hora: "14:00" })).toBeNull();
  });

  it("rechaza fecha u hora invalidas", () => {
    expect(validarTurno({ fecha: "2026-13-01", hora: "14:00" })).toEqual(expect.any(String));
    expect(validarTurno({ fecha: "2026-12-20", hora: "25:00" })).toEqual(expect.any(String));
  });
});
