import { describe, it, expect, vi } from "vitest";
import { createReservasRepository, ErrorAlmacenamiento } from "./reservasRepository.js";

const crearStorageFalso = (inicial = {}) => {
  const datos = { ...inicial };
  return {
    getItem: vi.fn((k) => datos[k] ?? null),
    setItem: vi.fn((k, v) => {
      datos[k] = v;
    }),
  };
};

describe("reservasRepository", () => {
  it("guarda y lista reservas", () => {
    const repo = createReservasRepository(crearStorageFalso());
    repo.guardar({ id: "A" });
    repo.guardar({ id: "B" });
    expect(repo.listar().map((r) => r.id)).toEqual(["A", "B"]);
  });

  it("devuelve lista vacia si el contenido esta corrupto", () => {
    const repo = createReservasRepository(crearStorageFalso({ "cds.reservas.v1": "{no-json" }));
    expect(repo.listar()).toEqual([]);
  });

  it("devuelve lista vacia si el contenido no es un arreglo", () => {
    const repo = createReservasRepository(crearStorageFalso({ "cds.reservas.v1": '{"a":1}' }));
    expect(repo.listar()).toEqual([]);
  });

  it("lanza ErrorAlmacenamiento si no puede escribir", () => {
    const storage = crearStorageFalso();
    storage.setItem.mockImplementation(() => {
      throw new Error("QuotaExceeded");
    });
    const repo = createReservasRepository(storage);
    expect(() => repo.guardar({ id: "A" })).toThrow(ErrorAlmacenamiento);
  });
});
