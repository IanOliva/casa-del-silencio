import { describe, it, expect, afterEach, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "../test/renderApp.jsx";
import { tours } from "../data/tours.js";

const iniciarSesion = () =>
  window.sessionStorage.setItem(
    "cds.booking.v1",
    JSON.stringify({ cliente: { nombre: "Ana Pérez", email: "ana@mail.com" } })
  );

const simularMedia = (coincide) => {
  window.matchMedia = vi.fn((consulta) => ({
    matches: coincide(consulta),
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
};

afterEach(() => {
  delete window.matchMedia;
});

describe("Tours", () => {
  it("muestra el libro por defecto y permite pasar a la lista", async () => {
    const user = userEvent.setup();
    iniciarSesion();
    renderApp("/tours");

    expect(screen.getByTestId("libro")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /ver detalle/i })).toHaveLength(tours.length);

    await user.click(screen.getByRole("button", { name: /ver como lista/i }));

    expect(screen.queryByTestId("libro")).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /ver detalle/i })).toHaveLength(tours.length);
  });

  it("arranca en vista de lista en pantallas chicas", () => {
    simularMedia((consulta) => consulta.includes("max-width"));
    iniciarSesion();
    renderApp("/tours");

    expect(screen.queryByTestId("libro")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /ver como libro/i })).toBeInTheDocument();
  });

  it("arranca en vista de lista si se prefiere menos movimiento", () => {
    simularMedia((consulta) => consulta.includes("reduced-motion"));
    iniciarSesion();
    renderApp("/tours");

    expect(screen.queryByTestId("libro")).not.toBeInTheDocument();
  });

  it("navega al detalle desde la lista", async () => {
    const user = userEvent.setup();
    simularMedia((consulta) => consulta.includes("max-width"));
    iniciarSesion();
    renderApp("/tours");

    await user.click(screen.getByRole("link", { name: /ver detalle: protocolo outbreak/i }));

    expect(await screen.findByRole("heading", { name: /protocolo outbreak/i })).toBeInTheDocument();
  });
});
