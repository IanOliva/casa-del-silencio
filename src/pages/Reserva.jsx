import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Boton from "../components/Boton.jsx";
import Pagina from "../components/Pagina.jsx";
import { useBooking } from "../hooks/useBooking.js";
import { CODIGOS_ERROR } from "../services/reservasService.js";
import { reservasService } from "../services/index.js";
import { formatearFechaLarga, formatearMoneda } from "../utils/formato.js";

const ETIQUETA_MOTIVO = { ocupado: "Ocupado", cerrado: "Cerrado" };

const Reserva = () => {
  const navigate = useNavigate();
  const {
    cliente,
    tourSeleccionado: tour,
    turnoSeleccionado,
    setTurnoSeleccionado,
    setReservaConfirmada,
  } = useBooking();

  const [jugadores, setJugadores] = useState(tour.jugadoresMin);
  const [errores, setErrores] = useState({});

  const fecha = turnoSeleccionado?.fecha ?? "";
  const hora = turnoSeleccionado?.hora ?? null;
  const { minima, maxima } = reservasService.rangoFechas();

  // Se consulta en cada render para reflejar reservas hechas en otra pestana.
  const turnos = fecha ? reservasService.listarTurnos(tour.id, fecha) : [];

  const horaValida = turnos.some((t) => t.hora === hora && t.disponible);
  const total = tour.precioPorPersona * jugadores;

  const cambiarFecha = (e) => {
    setErrores({});
    setTurnoSeleccionado(e.target.value ? { fecha: e.target.value, hora: null } : null);
  };

  const elegirHora = (nuevaHora) => {
    setErrores({});
    setTurnoSeleccionado({ fecha, hora: nuevaHora });
  };

  const confirmar = (e) => {
    e.preventDefault();
    const resultado = reservasService.crearReserva({
      cliente,
      tourId: tour.id,
      fecha,
      hora,
      jugadores,
    });

    if (resultado.ok) {
      setReservaConfirmada(resultado.reserva);
      navigate("/confirmacion", { replace: true });
      return;
    }

    setErrores(resultado.errores);
    if (resultado.codigo === CODIGOS_ERROR.TURNO_NO_DISPONIBLE) {
      setTurnoSeleccionado({ fecha, hora: null });
    }
  };

  const mensajesError = Object.values(errores);

  return (
    <Pagina>
      <Link
        to={`/tours/${tour.id}`}
        className="text-sm underline text-neutral-300 hover:text-white"
      >
        &larr; Volver al detalle
      </Link>

      <h1 className="mt-4 mb-6 text-3xl font-bold uppercase">Reservar: {tour.titulo}</h1>

      <form onSubmit={confirmar} className="flex flex-col gap-8" noValidate>
        <div className="flex flex-col gap-2">
          <label htmlFor="fecha" className="font-bold">
            Fecha
          </label>
          <input
            id="fecha"
            type="date"
            min={minima}
            max={maxima}
            value={fecha}
            onChange={cambiarFecha}
            className="w-fit rounded border border-neutral-500 bg-neutral-900 px-3 py-2 text-neutral-100 scheme-dark"
          />
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="font-bold mb-2">Horario</legend>
          {!fecha && <p className="text-neutral-400">Elegí una fecha para ver los horarios.</p>}
          {fecha && turnos.length === 0 && (
            <p className="text-neutral-400">No hay turnos disponibles para esta fecha.</p>
          )}
          <div className="flex flex-wrap gap-3">
            {turnos.map((turno) => {
              const seleccionado = turno.hora === hora;
              return (
                <button
                  key={turno.hora}
                  type="button"
                  disabled={!turno.disponible}
                  aria-pressed={seleccionado}
                  onClick={() => elegirHora(turno.hora)}
                  className={`rounded border px-4 py-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 disabled:cursor-not-allowed disabled:text-neutral-500 disabled:line-through ${
                    seleccionado
                      ? "border-red-500 bg-red-700 text-white"
                      : "border-neutral-500 hover:bg-neutral-800"
                  }`}
                >
                  {turno.hora}
                  {!turno.disponible && (
                    <span className="ml-2 text-xs no-underline">
                      ({ETIQUETA_MOTIVO[turno.motivo]})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <span id="etiqueta-jugadores" className="font-bold">
            Jugadores
          </span>
          <div className="flex items-center gap-4" role="group" aria-labelledby="etiqueta-jugadores">
            <Boton
              variante="secundario"
              aria-label="Menos jugadores"
              disabled={jugadores <= tour.jugadoresMin}
              onClick={() => setJugadores((j) => j - 1)}
            >
              &minus;
            </Boton>
            <output aria-live="polite" className="min-w-8 text-center text-xl">
              {jugadores}
            </output>
            <Boton
              variante="secundario"
              aria-label="Más jugadores"
              disabled={jugadores >= tour.jugadoresMax}
              onClick={() => setJugadores((j) => j + 1)}
            >
              +
            </Boton>
            <span className="text-sm text-neutral-400">
              (de {tour.jugadoresMin} a {tour.jugadoresMax})
            </span>
          </div>
        </div>

        <section aria-labelledby="titulo-resumen" className="rounded border border-neutral-700 p-4">
          <h2 id="titulo-resumen" className="font-bold mb-2">
            Resumen
          </h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt className="text-neutral-400">Turno</dt>
            <dd>{fecha && hora ? `${formatearFechaLarga(fecha)}, ${hora}` : "Sin elegir"}</dd>
            <dt className="text-neutral-400">Jugadores</dt>
            <dd>{jugadores}</dd>
            <dt className="text-neutral-400">Total</dt>
            <dd className="font-bold">{formatearMoneda(total)}</dd>
          </dl>
        </section>

        {mensajesError.length > 0 && (
          <div role="alert" className="rounded border border-red-500 bg-red-950 p-3 text-red-100">
            {mensajesError.map((mensaje) => (
              <p key={mensaje}>{mensaje}</p>
            ))}
          </div>
        )}

        <Boton type="submit" disabled={!horaValida} className="w-fit">
          Confirmar reserva
        </Boton>
      </form>
    </Pagina>
  );
};

export default Reserva;
