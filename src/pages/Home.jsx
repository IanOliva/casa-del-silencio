import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../context/BookingContext.jsx";
import LightRays from "../components/LightRays.jsx";
import { MorphingText } from "../components/MorphingText";

const Home = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const { setCliente } = useContext(BookingContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Guardar datos en el contexto
    setCliente({ nombre, email });

    // Redirigir a la página de tours
    navigate("/tours");
  };
  return (
    <section className="relative bg-black h-screen w-full ">
      <LightRays
        raysOrigin="top-center"
        raysColor="#ff0000"
        raysSpeed={1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0.1}
        distortion={0.05}
        className="custom-rays absolute inset-0 -z-10"
      />
      <div className="text-white flex flex-col justify-center items-center gap-8 h-full absolute inset-0">
        <MorphingText
          texts={[
            "Tours Disponibles",
            "Explora Nuestras Aventuras",
            "Descubre Nuevos Destinos",
            "La maldición del tripi tropi",
          ]}
        />
        <form onSubmit={handleSubmit} className="login-form">
          <div className="flex flex-col gap-4 p-8">
            <p className="text-center text-3xl font-bold drop-shadow-[0_0_8px_#8b0000] text-[#300] mb-2 tracking-wider font-[Special_Elite]">
              INGRESAR
            </p>

            <input
              className="w-full rounded-md bg-[rgba(255,255,255,0.12)] border border-[#5e2a22] px-4 py-3 text-[#3b1a15] placeholder-[#5e2a22ad] font-[Special_Elite] tracking-wide shadow-inner focus:outline-none focus:ring-2 focus:ring-[#8b1e13] transition"
              placeholder="Nombre"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <input
              className="w-full rounded-md bg-[rgba(255,255,255,0.12)] border border-[#5e2a22] px-4 py-3 text-[#3b1a15] placeholder-[#5e2a22ad] font-[Special_Elite] tracking-wide shadow-inner focus:outline-none focus:ring-2 focus:ring-[#8b1e13] transition"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button
              type="submit"
              className="mt-4 inline-block cursor-pointer rounded-md  px-4 py-3.5 text-center text-sm font-bold uppercase text-[#f2dfd0] tracking-widest drop-shadow-[0_0_6px_#200] transition hover:bg-[#8b0000] hover:drop-shadow-[0_0_10px_#600] active:scale-95 font-[Special_Elite] before:content-[''] before:absolute before:-inset-5 before:bg-[url('/src/assets/ink-blots.png')] before:bg-contain before:bg-no-repeat before:opacity-20 before:pointer-events-none"
            >
              Continuar
            </button>
          </div>
        </form>

        <div />
      </div>
    </section>
  );
};

export default Home;
