// Contenedor comun de las paginas internas: landmark <main>, fondo oscuro y ancho acotado.
const Pagina = ({ children, ancho = "max-w-3xl" }) => (
  <main className="min-h-dvh bg-black text-neutral-100 font-maquina px-4 py-8">
    <div className={`mx-auto w-full ${ancho}`}>{children}</div>
  </main>
);

export default Pagina;
