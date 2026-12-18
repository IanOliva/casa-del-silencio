import { Navigate, useNavigate } from "react-router-dom";
import { useBooking } from "../hooks/useBooking.js";
import TourImagen from "../components/TourImagen.jsx";
import HTMLFlipBook from "react-pageflip";
import { tours } from "../data/tours";

const Tours = () => {
  const { cliente, setTourSeleccionado } = useBooking();
  const navigate = useNavigate();

  if (!cliente) return <Navigate to="/" replace />;

  const elegirTour = (tour) => {
    setTourSeleccionado(tour);
    navigate(`/tours/${tour.id}`);
  };

  return (
    <section className="w-full h-screen bg-black text-white flex flex-col items-center justify-center gap-8 relative">
      <HTMLFlipBook
        width={400}
        height={500}
        maxShadowOpacity={0.5}
        drawShadow={true}
        showCover={true}
        size="fixed"
      >
        <div className="page book-cover" style={{ background: "transparent" }}>
          <div className="page-content cover">
            
          </div>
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
              className="mt-auto bg-red-700 hover:bg-red-900 px-4 py-2 rounded font-bold"
              onClick={() => elegirTour(tour)}
            >
              Reservar
            </button>
          </div>
        ))}
      </HTMLFlipBook>
    </section>
  );
};

export default Tours;
