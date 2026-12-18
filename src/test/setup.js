import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// LightRays usa WebGL (ogl) y MorphingText corre un loop de animacion: jsdom no
// soporta WebGL y ninguno de los dos es relevante para la logica probada.
vi.mock("../components/LightRays.jsx", () => ({ default: () => null }));
vi.mock("../components/MorphingText.jsx", () => ({ MorphingText: () => null }));

// react-pageflip depende de medidas reales del DOM: se reemplaza por un contenedor.
vi.mock("react-pageflip", async () => {
  const { createElement } = await import("react");
  return {
    default: ({ children }) => createElement("div", { "data-testid": "libro" }, children),
  };
});

// Sin globals de vitest, RTL no limpia el DOM solo entre tests.
afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.sessionStorage.clear();
});
