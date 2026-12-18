import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { BookingProvider } from "./BookingProvider.jsx";
import { useBooking } from "../hooks/useBooking.js";
import { tours } from "../data/tours.js";

const renderBooking = () => renderHook(() => useBooking(), { wrapper: BookingProvider });

describe("BookingProvider", () => {
  it("guarda el tour como id y lo expone resuelto", () => {
    const { result } = renderBooking();
    act(() => result.current.setTourSeleccionado(tours[1]));
    expect(result.current.tourSeleccionado.titulo).toBe(tours[1].titulo);
  });

  it("restaura el estado desde sessionStorage al volver a montar", () => {
    const primero = renderBooking();
    act(() => primero.result.current.setCliente({ nombre: "Ana", email: "ana@mail.com" }));
    act(() => primero.result.current.setTurnoSeleccionado({ fecha: "2026-12-20", hora: "17:00" }));
    primero.unmount();

    const segundo = renderBooking();
    expect(segundo.result.current.cliente).toEqual({ nombre: "Ana", email: "ana@mail.com" });
    expect(segundo.result.current.turnoSeleccionado).toEqual({ fecha: "2026-12-20", hora: "17:00" });
  });

  it("ignora un tourId guardado que ya no existe", () => {
    window.sessionStorage.setItem("cds.booking.v1", JSON.stringify({ tourId: 999 }));
    const { result } = renderBooking();
    expect(result.current.tourSeleccionado).toBeNull();
  });

  it("arranca vacio si el storage esta corrupto", () => {
    window.sessionStorage.setItem("cds.booking.v1", "{roto");
    const { result } = renderBooking();
    expect(result.current.cliente).toBeNull();
  });

  it("nuevaReserva conserva al cliente y limpia el resto", () => {
    const { result } = renderBooking();
    act(() => {
      result.current.setCliente({ nombre: "Ana", email: "ana@mail.com" });
      result.current.setTourSeleccionado(tours[0]);
      result.current.setReservaConfirmada({ id: "CDS-X" });
    });
    act(() => result.current.nuevaReserva());

    expect(result.current.cliente).not.toBeNull();
    expect(result.current.tourSeleccionado).toBeNull();
    expect(result.current.reservaConfirmada).toBeNull();
  });

  it("reiniciar borra todo", () => {
    const { result } = renderBooking();
    act(() => result.current.setCliente({ nombre: "Ana", email: "ana@mail.com" }));
    act(() => result.current.reiniciar());
    expect(result.current.cliente).toBeNull();
  });
});
