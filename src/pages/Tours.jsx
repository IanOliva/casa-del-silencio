import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HTMLFlipBook from "react-pageflip";
import Boton from "../components/Boton.jsx";
import TourImagen from "../components/TourImagen.jsx";
import { tours } from "../data/tours.js";

const prefiere = (consulta) => globalThis.matchMedia?.(consulta).matches ?? false;

// El libro animado no funciona bien en pantallas chicas ni para quien pidio menos movimiento.
const vistaInicial = () =>
  prefiere("(max-width: 767px)") || prefiere("(prefers-reduced-motion: reduce)")
    ? "lista"
    : "libro";

const Tours = () => {
  const navigate = useNavigate();
  const [vista, setVista] = useState(vistaInicial);

  const verTour = (tour) => navigate(`/tours/${tour.id}`);

  return (
    <main className="min-h-dvh w-full bg-black text-white flex flex-col items-center gap-6 px-4 py-8">
      <div className="flex w-full max-w-4xl flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold uppercase font-maquina">Elegí tu aventura</h1>
        <Boton
          variante="secundario"
          onClick={() => setVista(vista === "libro" ? "lista" : "libro")}
        >
          {vista === "libro" ? "Ver como lista" : "Ver como libro"}
        </Boton>
      </div>

      {vista === "libro" ? (
        <div className="w-full max-w-4xl">
          <HTMLFlipBook
            width={400}
            height={500}
            minWidth={280}
            maxWidth={450}
            minHeight={380}
            maxHeight={560}
            maxShadowOpacity={0.5}
            drawShadow={true}
            showCover={true}
            size="stretch"
            className="mx-auto"
          >
            <div className="page book-cover" style={{ background: "transparent" }}>
              <div className="page-content cover"></div>
            </div>

            {tours.map((tour) => (
              <div
                key={tour.id}
                className="page pagina-papel text-white p-5 flex flex-col items-center before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.8)_100%)] before:pointer-events-none font-typewriter"
              >
                <h2 className="text-2xl font-bold mb-3 uppercase text-center">{tour.titulo}</h2>
                <TourImagen
                  tour={tour}
                  className="w-full h-60 object-cover rounded mb-3 filter sepia"
                />
                <p className="text-sm mb-4">{tour.descripcion}</p>
                <button
                  className="mt-auto bg-red-700 hover:bg-red-900 px-4 py-2 rounded font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
                  onClick={() => verTour(tour)}
                >
                  Ver detalle
                </button>
              </div>
            ))}
          </HTMLFlipBook>
        </div>
      ) : (
        <ul className="grid w-full max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <li
              key={tour.id}
              className="flex flex-col gap-3 rounded border border-neutral-700 bg-neutral-950 p-4"
            >
              <TourImagen tour={tour} className="h-40 w-full rounded object-cover sepia" />
              <h2 className="text-xl font-bold uppercase font-maquina">{tour.titulo}</h2>
              <p className="text-sm text-neutral-300">{tour.descripcion}</p>
              <p className="text-sm text-neutral-400">
                {tour.duracionMin} min · {tour.jugadoresMin} a {tour.jugadoresMax} jugadores
              </p>
              <Link
                to={`/tours/${tour.id}`}
                className="mt-auto rounded bg-red-700 px-4 py-2 text-center font-bold hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                Ver detalle
                <span className="sr-only">: {tour.titulo}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default Tours;
