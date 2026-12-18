# Plan de pruebas

## Estado actual

74 tests automáticos (`npm run test:run`), ejecutados también en CI.

| Capa | Archivo | Tests | Qué cubre |
|---|---|---|---|
| Unidad | `utils/fechas.test.js` | 5 | Fechas sin corrimiento de zona horaria, fin de mes y de año. |
| Unidad | `utils/validadores.test.js` | 22 | Nombre, email, jugadores y turno; entradas hostiles como etiquetas HTML. |
| Unidad | `services/turnos.test.js` | 5 | Generación de horarios, cierre del local, días cerrados, antelación. |
| Unidad | `services/reservasRepository.test.js` | 4 | Persistencia, contenido corrupto, storage lleno o bloqueado. |
| Unidad | `services/reservasService.test.js` | 16 | Reglas de reserva, doble reserva, rangos de fecha, errores por campo. |
| Integración | `context/BookingProvider.test.jsx` | 6 | Persistencia en sessionStorage, estado corrupto, reinicio. |
| Integración | `components/RutasProtegidas.test.jsx` | 5 | Redirección de cada ruta sin cliente y página 404. |
| Integración | `pages/Home.test.jsx` | 3 | Etiquetas, errores accesibles, avance con datos válidos. |
| Integración | `pages/Tours.test.jsx` | 4 | Vista de libro y de lista, selección automática según pantalla y movimiento. |
| Integración | `App.test.jsx` | 2 | Flujo completo ingreso → tour → turno → confirmación, y turno ocupado deshabilitado. |
| Integración | `hooks/useBooking.test.jsx` | 2 | Uso fuera del provider y actualización de estado. |

Los efectos visuales (`LightRays`, `MorphingText`) y `react-pageflip` se reemplazan por
dobles en `src/test/setup.js`, porque jsdom no soporta WebGL ni mide el DOM.

## Casos de prueba manuales pendientes

| # | Caso | Resultado esperado |
|---|---|---|
| M1 | Abrir `/tours/3` directo en una pestaña nueva | Redirige al inicio; tras ingresar, se puede entrar al detalle. |
| M2 | Reservar un turno y recargar la página de confirmación | El código y el resumen siguen visibles. |
| M3 | Reservar el mismo turno en dos pestañas | La segunda informa que ya no está disponible. |
| M4 | Navegar todo el flujo solo con teclado | Orden de foco lógico, foco siempre visible. |
| M5 | Activar "reducir movimiento" en el sistema operativo | Sin rayos animados ni texto morphing; Tours abre en lista. |
| M6 | Probar en un móvil de 360 px de ancho | Sin scroll horizontal; formulario usable con el teclado en pantalla. |
| M7 | Bloquear localStorage (navegación privada estricta) | La app informa el error al confirmar, sin romperse. |

## Próximas capas de prueba

1. **End to end** con Playwright: el flujo feliz y los conflictos, en Chromium, Firefox y WebKit.
2. **Accesibilidad automática** con `axe-core` sobre cada página, y revisión manual con lector de pantalla.
3. **Rendimiento** con Lighthouse CI, con presupuesto sobre el peso total y el LCP.
4. **Contrato y concurrencia** al incorporar el backend: dos solicitudes simultáneas al mismo turno deben dar una confirmación y un conflicto.
5. **Cobertura**: agregar `@vitest/coverage-v8` y fijar un umbral mínimo en el servicio de reservas.
