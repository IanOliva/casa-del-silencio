import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./test/renderApp.jsx";
import { reservasService } from "./services/index.js";
import { aFechaISO, sumarDias } from "./utils/fechas.js";

const fechaFutura = () => sumarDias(aFechaISO(new Date()), 5);

async function ingresar(user) {
  await user.type(screen.getByLabelText(/nombre/i), "Ana Pérez");
  await user.type(screen.getByLabelText(/email/i), "ana@mail.com");
  await user.click(screen.getByRole("button", { name: /continuar/i }));
}

describe("flujo completo de reserva", () => {
  it("permite ingresar, elegir un tour, un turno y confirmar", async () => {
    const user = userEvent.setup();
    renderApp("/");

    await ingresar(user);
    await user.click((await screen.findAllByRole("button", { name: /ver detalle/i }))[0]);

    expect(await screen.findByRole("heading", { name: /el último pasillo/i })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /reservar turno/i }));

    expect(await screen.findByRole("heading", { name: /reservar: el último pasillo/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /confirmar reserva/i })).toBeDisabled();

    const fecha = fechaFutura();
    const inputFecha = screen.getByLabelText("Fecha");
    await user.clear(inputFecha);
    await user.type(inputFecha, fecha);

    await user.click(screen.getByRole("button", { name: "17:00" }));
    await user.click(screen.getByRole("button", { name: /más jugadores/i }));
    await user.click(screen.getByRole("button", { name: /confirmar reserva/i }));

    expect(await screen.findByRole("heading", { name: /reserva confirmada/i })).toBeInTheDocument();
    expect(screen.getByText(/^CDS-[A-Z0-9]{6}$/)).toBeInTheDocument();
    expect(screen.getByText("Ana Pérez")).toBeInTheDocument();

    // El turno queda ocupado para el siguiente visitante.
    const turno = reservasService.listarTurnos(1, fecha).find((t) => t.hora === "17:00");
    expect(turno.disponible).toBe(false);
  });

  it("no permite elegir un turno ya reservado", async () => {
    const user = userEvent.setup();
    const fecha = fechaFutura();
    reservasService.crearReserva({
      cliente: { nombre: "Otra Persona", email: "otra@mail.com" },
      tourId: 1,
      fecha,
      hora: "17:00",
      jugadores: 2,
    });

    renderApp("/");
    await ingresar(user);
    await user.click((await screen.findAllByRole("button", { name: /ver detalle/i }))[0]);
    await user.click(await screen.findByRole("button", { name: /reservar turno/i }));

    const inputFecha = await screen.findByLabelText("Fecha");
    await user.clear(inputFecha);
    await user.type(inputFecha, fecha);

    expect(screen.getByRole("button", { name: /17:00/ })).toBeDisabled();
  });
});
