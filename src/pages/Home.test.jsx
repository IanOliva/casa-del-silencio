import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "../test/renderApp.jsx";

describe("Home", () => {
  it("asocia cada campo con su etiqueta", () => {
    renderApp("/");
    expect(screen.getByLabelText("Nombre")).toHaveAttribute("autocomplete", "name");
    expect(screen.getByLabelText("Email")).toHaveAttribute("autocomplete", "email");
  });

  it("muestra errores accesibles y no avanza con datos invalidos", async () => {
    const user = userEvent.setup();
    renderApp("/");

    await user.type(screen.getByLabelText("Email"), "no-es-un-email");
    await user.click(screen.getByRole("button", { name: /continuar/i }));

    const nombre = screen.getByLabelText("Nombre");
    expect(nombre).toHaveAttribute("aria-invalid", "true");
    expect(nombre).toHaveAccessibleDescription(/al menos 2 caracteres/i);
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(/email válido/i);
    expect(screen.queryByTestId("libro")).not.toBeInTheDocument();
  });

  it("avanza a los tours con datos validos", async () => {
    const user = userEvent.setup();
    renderApp("/");

    await user.type(screen.getByLabelText("Nombre"), "Ana Pérez");
    await user.type(screen.getByLabelText("Email"), "ana@mail.com");
    await user.click(screen.getByRole("button", { name: /continuar/i }));

    expect(await screen.findByTestId("libro")).toBeInTheDocument();
  });
});
