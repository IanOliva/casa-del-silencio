import { describe, it, expect, beforeEach } from "vitest";
import { createReservasService, generarCodigo, CODIGOS_ERROR } from "./reservasService.js";
import { CONFIG_NEGOCIO } from "../config/negocio.js";
import { ErrorAlmacenamiento } from "./reservasRepository.js";

const crearRepositorioEnMemoria = () => {
  const reservas = [];
  return {
    listar: () => [...reservas],
    guardar: (r) => {
      reservas.push(r);
      return r;
    },
  };
};

// Viernes 18/12/2026, 10:00 hs.
const AHORA = new Date(2026, 11, 18, 10, 0);
const TOUR_ID = 1;
const FECHA = "2026-12-19";

const datosValidos = (extra = {}) => ({
  cliente: { nombre: "Ana Pérez", email: "ana@mail.com" },
  tourId: TOUR_ID,
  fecha: FECHA,
  hora: "17:00",
  jugadores: 4,
  ...extra,
});

describe("reservasService", () => {
  let repository;
  let service;

  beforeEach(() => {
    repository = crearRepositorioEnMemoria();
    let n = 0;
    service = createReservasService({
      repository,
      config: CONFIG_NEGOCIO,
      ahora: () => AHORA,
      generarId: () => `CDS-TEST${++n}`,
    });
  });

  describe("crearReserva", () => {
    it("crea una reserva valida con total calculado", () => {
      const r = service.crearReserva(datosValidos());
      expect(r.ok).toBe(true);
      expect(r.reserva).toMatchObject({
        id: "CDS-TEST1",
        tourId: TOUR_ID,
        fecha: FECHA,
        hora: "17:00",
        jugadores: 4,
        total: 4 * 18000,
        estado: "confirmada",
      });
      expect(repository.listar()).toHaveLength(1);
    });

    it("guarda los datos del cliente normalizados", () => {
      const r = service.crearReserva(
        datosValidos({ cliente: { nombre: "  Ana  Pérez ", email: "ANA@Mail.com" } })
      );
      expect(r.reserva.cliente).toEqual({ nombre: "Ana Pérez", email: "ana@mail.com" });
    });

    it("impide reservar dos veces el mismo turno del mismo tour", () => {
      expect(service.crearReserva(datosValidos()).ok).toBe(true);
      const r = service.crearReserva(
        datosValidos({ cliente: { nombre: "Otra Persona", email: "otra@mail.com" } })
      );
      expect(r.ok).toBe(false);
      expect(r.codigo).toBe(CODIGOS_ERROR.TURNO_NO_DISPONIBLE);
      expect(repository.listar()).toHaveLength(1);
    });

    it("permite el mismo horario en otro tour", () => {
      service.crearReserva(datosValidos());
      expect(service.crearReserva(datosValidos({ tourId: 2 })).ok).toBe(true);
    });

    it("permite el mismo horario otro dia", () => {
      service.crearReserva(datosValidos());
      expect(service.crearReserva(datosValidos({ fecha: "2026-12-20" })).ok).toBe(true);
    });

    it("rechaza un horario que no existe en la grilla del tour", () => {
      const r = service.crearReserva(datosValidos({ hora: "17:15" }));
      expect(r.codigo).toBe(CODIGOS_ERROR.TURNO_NO_DISPONIBLE);
    });

    it("acepta un turno justo en el limite de antelacion minima", () => {
      // Son las 12:00 y el turno es a las 14:00: faltan exactamente 120 minutos.
      const servicio = createReservasService({
        repository: crearRepositorioEnMemoria(),
        ahora: () => new Date(2026, 11, 18, 12, 0),
      });
      expect(servicio.crearReserva(datosValidos({ fecha: "2026-12-18", hora: "14:00" })).ok).toBe(true);
    });

    it("rechaza un turno que empieza antes de la antelacion minima", () => {
      // Son las 13:00 y el turno es a las 14:00: faltan menos de 120 minutos.
      const servicio = createReservasService({
        repository: crearRepositorioEnMemoria(),
        ahora: () => new Date(2026, 11, 18, 13, 0),
      });
      const r = servicio.crearReserva(datosValidos({ fecha: "2026-12-18", hora: "14:00" }));
      expect(r.codigo).toBe(CODIGOS_ERROR.TURNO_NO_DISPONIBLE);
    });

    it("rechaza fechas pasadas y fechas fuera del rango maximo", () => {
      expect(service.crearReserva(datosValidos({ fecha: "2026-12-10" })).codigo).toBe(
        CODIGOS_ERROR.VALIDACION
      );
      expect(service.crearReserva(datosValidos({ fecha: "2027-06-01" })).codigo).toBe(
        CODIGOS_ERROR.VALIDACION
      );
    });

    it("devuelve errores por campo cuando los datos son invalidos", () => {
      const r = service.crearReserva({
        cliente: { nombre: "", email: "x" },
        tourId: TOUR_ID,
        fecha: "no-es-fecha",
        hora: "99:99",
        jugadores: 50,
      });
      expect(r.codigo).toBe(CODIGOS_ERROR.VALIDACION);
      expect(Object.keys(r.errores).sort()).toEqual(["email", "jugadores", "nombre", "turno"]);
      expect(repository.listar()).toHaveLength(0);
    });

    it("rechaza un tour inexistente", () => {
      const r = service.crearReserva(datosValidos({ tourId: 999 }));
      expect(r.codigo).toBe(CODIGOS_ERROR.VALIDACION);
      expect(r.errores.tour).toBeDefined();
    });

    it("informa un error de almacenamiento sin lanzar excepcion", () => {
      repository.guardar = () => {
        throw new ErrorAlmacenamiento();
      };
      const r = service.crearReserva(datosValidos());
      expect(r.codigo).toBe(CODIGOS_ERROR.ERROR_ALMACENAMIENTO);
    });
  });

  describe("listarTurnos", () => {
    it("marca como ocupado un turno reservado", () => {
      service.crearReserva(datosValidos());
      const turnos = service.listarTurnos(TOUR_ID, FECHA);
      expect(turnos.find((t) => t.hora === "17:00")).toMatchObject({
        disponible: false,
        motivo: "ocupado",
      });
      expect(turnos.find((t) => t.hora === "18:30").disponible).toBe(true);
    });

    it("devuelve lista vacia para un tour inexistente", () => {
      expect(service.listarTurnos(999, FECHA)).toEqual([]);
    });
  });

  describe("rangoFechas", () => {
    it("va desde hoy hasta el maximo configurado", () => {
      expect(service.rangoFechas()).toEqual({ minima: "2026-12-18", maxima: "2027-02-16" });
    });
  });
});

describe("generarCodigo", () => {
  it("genera codigos con prefijo y alfabeto sin caracteres ambiguos", () => {
    for (let i = 0; i < 50; i++) {
      expect(generarCodigo()).toMatch(/^CDS-[A-HJ-NP-Z2-9]{6}$/);
    }
  });
});
