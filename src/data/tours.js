// Las imagenes se resuelven con import.meta.url para que Vite las incluya en el build.
// Una ruta escrita como string ("src/assets/...") solo funciona en desarrollo.
const imagen = (archivo) =>
  new URL(`../assets/tours-img/${archivo}`, import.meta.url).href;

export const tours = [
  {
    id: 1,
    titulo: "El último pasillo",
    imagen: imagen("ultimo-pasillo.png"),
    descripcion: "Una antigua mansión donde habitan espíritus que buscan nuevos cuerpos.",
  },
  {
    id: 2,
    titulo: "Protocolo Outbreak",
    imagen: imagen("protocolo-outbreak.jpg"),
    descripcion: "Un hospital abandonado donde los pacientes siguen vagando sin descanso.",
  },
  {
    id: 3,
    titulo: "El Laboratorio Omega",
    imagen: imagen("laboratorio-omega.jpg"),
    descripcion: "Sometete al experimento prohibido, si es que podés sobrevivir...",
  },
  {
    id: 4,
    titulo: "La casa del silencio",
    imagen: imagen("casa-del-silencio.jpg"),
    descripcion: "Explora una casa donde el silencio es la única compañía, pero no estás solo.",
  },
  {
    id: 5,
    titulo: "Ritual Oculto",
    imagen: imagen("ritual-oculto.jpg"),
    descripcion: "Adéntrate en un bosque donde se llevan a cabo rituales ancestrales y oscuros.",
  },
  {
    id: 6,
    titulo: "La maldición del tripi tropi",
    // Pendiente: la imagen original (/img/tripi-tropi.jpg) no existe en el repositorio.
    imagen: null,
    descripcion:
      "Un lugar de aventuras y misterios, donde los viajeros se enamoran de la maldición del tripi tropi.",
  },
];

export const obtenerTourPorId = (id) =>
  tours.find((tour) => tour.id === Number(id)) ?? null;
