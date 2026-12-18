import { useNavigate } from "react-router-dom";
import Boton from "../components/Boton.jsx";
import Pagina from "../components/Pagina.jsx";
import { obtenerTourPorId } from "../data/tours.js";
import { useBooking } from "../hooks/useBooking.js";
import { formatearFechaLarga, formatearMoneda } from "../utils/formato.js";

const Confirmacion = () => {
  const navigate = useNavigate();
  const { reservaConfirmada: reserva, nuevaReserva, reiniciar } = useBooking();
  const tour = obtenerTourPorId(reserva.tourId);

  const reservarOtro = () => {
    nuevaReserva();
    navigate("/tours");
  };

  const salir = () => {
    reiniciar();
    navigate("/");
  };

  return (
    <Pagina>
      <h1 className="mb-2 text-3xl font-bold uppercase">Reserva confirmada</h1>
      <p className="mb-6 text-neutral-300">
        Guardá este código: lo vas a necesitar para presentarte en el local.
      </p>

      <p
        aria-label={`Código de reserva ${reserva.id}`}
        className="mb-8 w-fit rounded border border-red-500 px-6 py-3 text-3xl tracking-widest"
      >
        {reserva.id}
      </p>

      <dl className="mb-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="text-neutral-400">A nombre de</dt>
        <dd>{reserva.cliente.nombre}</dd>
        <dt className="text-neutral-400">Tour</dt>
        <dd>{tour?.titulo ?? "Tour no disponible"}</dd>
        <dt className="text-neutral-400">Fecha</dt>
        <dd>{formatearFechaLarga(reserva.fecha)}</dd>
        <dt className="text-neutral-400">Horario</dt>
        <dd>{reserva.hora}</dd>
        <dt className="text-neutral-400">Jugadores</dt>
        <dd>{reserva.jugadores}</dd>
        <dt className="text-neutral-400">Total</dt>
        <dd className="font-bold">{formatearMoneda(reserva.total, reserva.moneda)}</dd>
      </dl>

      <div className="flex flex-wrap gap-4">
        <Boton onClick={reservarOtro}>Reservar otro tour</Boton>
        <Boton variante="secundario" onClick={salir}>
          Salir
        </Boton>
      </div>
    </Pagina>
  );
};

export default Confirmacion;
