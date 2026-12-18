const BASE =
  "inline-flex items-center justify-center rounded px-4 py-2 font-bold transition " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTES = {
  primario: "bg-red-700 text-white hover:bg-red-900",
  secundario: "border border-neutral-500 text-neutral-100 hover:bg-neutral-800",
};

const Boton = ({ variante = "primario", className = "", type = "button", ...props }) => (
  <button type={type} className={`${BASE} ${VARIANTES[variante]} ${className}`} {...props} />
);

export default Boton;
