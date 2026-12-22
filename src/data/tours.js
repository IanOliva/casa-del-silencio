// Las imagenes se resuelven con import.meta.url para que Vite las incluya en el build.
// Una ruta escrita como string ("src/assets/...") solo funciona en desarrollo.
const imagen = (archivo) =>
  new URL(`../assets/tours-img/${archivo}`, import.meta.url).href;

// Duracion, cantidad de jugadores, dificultad y precio son valores de ejemplo
// (precioPorPersona en ARS): reemplazarlos por los datos reales del local.
export const tours = [
  {
    id: 1,
    titulo: "El último pasillo",
    imagen: imagen("ultimo-pasillo.webp"),
    descripcion: "Una antigua mansión donde habitan espíritus que buscan nuevos cuerpos.",
    duracionMin: 60,
    jugadoresMin: 2,
    jugadoresMax: 6,
    dificultad: "Media",
    precioPorPersona: 18000,
  },
  {
    id: 2,
    titulo: "Protocolo Outbreak",
    imagen: imagen("protocolo-outbreak.webp"),
    descripcion: "Un hospital abandonado donde los pacientes siguen vagando sin descanso.",
    duracionMin: 60,
    jugadoresMin: 2,
    jugadoresMax: 8,
    dificultad: "Alta",
    precioPorPersona: 18000,
  },
  {
    id: 3,
    titulo: "El Laboratorio Omega",
    imagen: imagen("laboratorio-omega.webp"),
    descripcion: "Sometete al experimento prohibido, si es que podés sobrevivir...",
    duracionMin: 75,
    jugadoresMin: 2,
    jugadoresMax: 6,
    dificultad: "Alta",
    precioPorPersona: 20000,
  },
  {
    id: 4,
    titulo: "La casa del silencio",
    imagen: imagen("casa-del-silencio.webp"),
    descripcion: "Explora una casa donde el silencio es la única compañía, pero no estás solo.",
    duracionMin: 60,
    jugadoresMin: 2,
    jugadoresMax: 5,
    dificultad: "Media",
    precioPorPersona: 18000,
  },
  {
    id: 5,
    titulo: "Ritual Oculto",
    imagen: imagen("ritual-oculto.webp"),
    descripcion: "Adéntrate en un bosque donde se llevan a cabo rituales ancestrales y oscuros.",
    duracionMin: 90,
    jugadoresMin: 3,
    jugadoresMax: 8,
    dificultad: "Alta",
    precioPorPersona: 22000,
  },
  {
    id: 6,
    titulo: "La maldición del tripi tropi",
    // Pendiente: la imagen original (/img/tripi-tropi.jpg) no existe en el repositorio.
    imagen: null,
    descripcion:
      "Un lugar de aventuras y misterios, donde los viajeros se enamoran de la maldición del tripi tropi.",
    duracionMin: 60,
    jugadoresMin: 2,
    jugadoresMax: 6,
    dificultad: "Baja",
    precioPorPersona: 16000,
  },
];

export const obtenerTourPorId = (id) =>
  tours.find((tour) => tour.id === Number(id)) ?? null;
