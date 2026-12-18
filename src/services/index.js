import { createReservasRepository } from "./reservasRepository.js";
import { createReservasService } from "./reservasService.js";

// Instancia usada por la aplicacion. Los tests crean la suya con dependencias falsas.
export const reservasService = createReservasService({
  repository: createReservasRepository(),
});
