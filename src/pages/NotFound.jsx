import { Link } from "react-router-dom";
import Pagina from "../components/Pagina.jsx";

const NotFound = () => (
  <Pagina>
    <h1 className="text-3xl font-bold mb-4">No encontramos lo que buscabas</h1>
    <p className="mb-6 text-neutral-300">
      La página no existe o el enlace ya no es válido.
    </p>
    <Link className="underline text-red-300 hover:text-red-200" to="/">
      Volver al inicio
    </Link>
  </Pagina>
);

export default NotFound;
