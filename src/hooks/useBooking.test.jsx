import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { BookingProvider } from "../context/BookingProvider.jsx";
import { useBooking } from "./useBooking.js";

describe("useBooking", () => {
  it("falla con un mensaje claro fuera del provider", () => {
    expect(() => renderHook(() => useBooking())).toThrow(/BookingProvider/);
  });

  it("expone y actualiza el cliente", () => {
    const { result } = renderHook(() => useBooking(), { wrapper: BookingProvider });
    expect(result.current.cliente).toBeNull();

    act(() => result.current.setCliente({ nombre: "Ana", email: "ana@mail.com" }));

    expect(result.current.cliente).toEqual({ nombre: "Ana", email: "ana@mail.com" });
  });
});
