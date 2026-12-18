import { useState } from "react";

// Muestra la imagen del tour o, si falta o falla la carga, un bloque oscuro con el titulo.
const TourImagen = ({ tour, className = "" }) => {
  const [fallo, setFallo] = useState(false);

  if (!tour.imagen || fallo) {
    return (
      <div
        role="img"
        aria-label={`Imagen no disponible: ${tour.titulo}`}
        className={`flex items-center justify-center bg-neutral-900 text-neutral-500 text-center p-4 ${className}`}
      >
        {tour.titulo}
      </div>
    );
  }

  return (
    <img
      src={tour.imagen}
      alt={tour.titulo}
      loading="lazy"
      decoding="async"
      onError={() => setFallo(true)}
      className={className}
    />
  );
};

export default TourImagen;
