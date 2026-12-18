import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { renderApp } from "../test/renderApp.jsx";

describe("guards de ruta", () => {
  it.each(["/tours", "/tours/1", "/reserva", "/confirmacion"])(
    "redirige %s al inicio si no hay cliente",
    (ruta) => {
      renderApp(ruta);
      expect(screen.getByRole("button", { name: /continuar/i })).toBeInTheDocument();
    }
  );

  it("muestra 404 en una ruta inexistente", () => {
    renderApp("/no-existe");
    expect(screen.getByRole("heading", { name: /no encontramos/i })).toBeInTheDocument();
  });
});
