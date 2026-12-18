import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../hooks/useBooking.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import LightRays from "../components/LightRays.jsx";
import { MorphingText } from "../components/MorphingText.jsx";
import { validarCliente } from "../utils/validadores.js";

const CLASE_INPUT =
  "w-full rounded-md bg-[rgba(255,255,255,0.12)] border border-[#5e2a22] px-4 py-3 text-[#3b1a15] placeholder-[#5e2a22ad] font-maquina tracking-wide shadow-inner focus:outline-none focus:ring-2 focus:ring-[#8b1e13] aria-[invalid=true]:border-[#8b0000] aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#8b0000] transition";

const CLASE_ETIQUETA = "block mb-1 text-sm font-bold text-[#3b1a15] font-maquina tracking-wide";

const CLASE_ERROR = "mt-1 text-sm font-bold text-[#8b0000] font-maquina";

const Home = () => {
  const { cliente, setCliente } = useBooking();
  const [nombre, setNombre] = useState(cliente?.nombre ?? "");
  const [email, setEmail] = useState(cliente?.email ?? "");
  const [errores, setErrores] = useState({});
  const navigate = useNavigate();
  const reducirMovimiento = usePrefersReducedMotion();

  const handleSubmit = (e) => {
    e.preventDefault();

    const { valido, errores: erroresValidacion, datos } = validarCliente({ nombre, email });
    setErrores(erroresValidacion);
    if (!valido) return;

    setCliente(datos);
    navigate("/tours");
  };

  return (
    <main className="relative isolate bg-black h-screen w-full">
      <LightRays
        raysOrigin="top-center"
        raysColor="#ff0000"
        raysSpeed={reducirMovimiento ? 0 : 1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={!reducirMovimiento}
        mouseInfluence={0.1}
        noiseAmount={0.1}
        distortion={0.05}
        className="custom-rays absolute inset-0 -z-10"
      />
      <div className="text-white flex flex-col justify-center items-center gap-8 h-full absolute inset-0 overflow-y-auto">
        {/* El texto animado es decorativo: se oculta a lectores de pantalla para no repetir cambios. */}
        <div aria-hidden="true" className="w-full">
          {reducirMovimiento ? (
            <p className="text-center font-serif text-4xl font-bold">La Casa del Silencio</p>
          ) : (
            <MorphingText
              texts={[
                "Tours Disponibles",
                "Explora Nuestras Aventuras",
                "Descubre Nuevos Destinos",
                "La maldición del tripi tropi",
              ]}
            />
          )}
        </div>

        <form onSubmit={handleSubmit} className="login-form w-full max-w-sm" noValidate>
          <div className="flex flex-col gap-4 p-8">
            <h1 className="text-center text-3xl font-bold drop-shadow-[0_0_8px_#8b0000] text-[#300] mb-2 tracking-wider font-maquina">
              INGRESAR
            </h1>

            <div>
              <label htmlFor="nombre" className={CLASE_ETIQUETA}>
                Nombre
              </label>
              <input
                id="nombre"
                className={CLASE_INPUT}
                type="text"
                autoComplete="name"
                maxLength={60}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                aria-invalid={Boolean(errores.nombre)}
                aria-describedby={errores.nombre ? "nombre-error" : undefined}
              />
              {errores.nombre && (
                <p id="nombre-error" role="alert" className={CLASE_ERROR}>
                  {errores.nombre}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className={CLASE_ETIQUETA}>
                Email
              </label>
              <input
                id="email"
                className={CLASE_INPUT}
                type="email"
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errores.email)}
                aria-describedby={errores.email ? "email-error" : undefined}
              />
              {errores.email && (
                <p id="email-error" role="alert" className={CLASE_ERROR}>
                  {errores.email}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="relative mt-4 inline-block cursor-pointer rounded-md px-4 py-3.5 text-center text-sm font-bold uppercase text-[#f2dfd0] tracking-widest drop-shadow-[0_0_6px_#200] transition hover:bg-[#8b0000] hover:drop-shadow-[0_0_10px_#600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b1e13] active:scale-95 font-maquina before:content-[''] before:absolute before:-inset-5 before:bg-[url('/src/assets/ink-blots.png')] before:bg-contain before:bg-no-repeat before:opacity-20 before:pointer-events-none"
            >
              Continuar
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Home;
