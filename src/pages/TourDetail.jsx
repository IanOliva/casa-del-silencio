import { Link, useNavigate, useParams } from "react-router-dom";
import Boton from "../components/Boton.jsx";
import Pagina from "../components/Pagina.jsx";
import TourImagen from "../components/TourImagen.jsx";
import { obtenerTourPorId } from "../data/tours.js";
import { useBooking } from "../hooks/useBooking.js";
import { formatearMoneda } from "../utils/formato.js";
import NotFound from "./NotFound.jsx";

const TourDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setTourSeleccionado, setTurnoSeleccionado } = useBooking();
  const tour = obtenerTourPorId(id);

  if (!tour) return <NotFound />;

  const reservar = () => {
    setTourSeleccionado(tour);
    setTurnoSeleccionado(null);
    navigate("/reserva");
  };

  return (
    <Pagina>
      <Link to="/tours" className="text-sm underline text-neutral-300 hover:text-white">
        &larr; Volver a los tours
      </Link>

      <h1 className="mt-4 mb-4 text-3xl font-bold uppercase">{tour.titulo}</h1>

      <TourImagen
        tour={tour}
        className="w-full h-64 object-cover rounded mb-6 sepia"
      />

      <p className="mb-6 text-lg">{tour.descripcion}</p>

      <dl className="grid grid-cols-2 gap-4 mb-8 sm:grid-cols-4">
        <div>
          <dt className="text-sm text-neutral-400">Duración</dt>
          <dd>{tour.duracionMin} min</dd>
        </div>
        <div>
          <dt className="text-sm text-neutral-400">Jugadores</dt>
          <dd>
            {tour.jugadoresMin} a {tour.jugadoresMax}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-neutral-400">Dificultad</dt>
          <dd>{tour.dificultad}</dd>
        </div>
        <div>
          <dt className="text-sm text-neutral-400">Precio por persona</dt>
          <dd>{formatearMoneda(tour.precioPorPersona)}</dd>
        </div>
      </dl>

      <Boton onClick={reservar}>Reservar turno</Boton>
    </Pagina>
  );
};

export default TourDetail;
