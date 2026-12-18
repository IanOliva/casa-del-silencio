# Auditoría del estado inicial

Revisión del repositorio en el commit `init` (`20e84c1`). Cada hallazgo indica si lo
resuelve esta serie de parches. Severidad: **Alta** bloquea el uso o expone un riesgo
real, **Media** degrada la experiencia, **Baja** es deuda menor.

## Funcionalidad y calidad de código

| # | Hallazgo | Sev. | Estado |
|---|---|---|---|
| F1 | `Reserva`, `TourDetail` y `Confirmacion` eran placeholders: el flujo no se podía completar. | Alta | Resuelto |
| F2 | `Tours.jsx`: `if (!cliente) <Navigate to="/" />;` no tenía `return`, así que el guard no redirigía nunca. | Alta | Resuelto (guards por ruta) |
| F3 | `Tours.jsx` importaba `react` como símbolo nombrado (no existe) y `App.jsx` usaba `react-router` en lugar de `react-router-dom`. | Media | Resuelto |
| F4 | `npm run lint` fallaba con 2 errores (contexto exportado junto al componente, import sin uso). | Media | Resuelto |
| F5 | Todo el estado vivía en memoria: un F5 perdía cliente y selección. | Media | Resuelto (sessionStorage) |
| F6 | No había tests ni CI. | Media | Resuelto (74 tests, workflow de GitHub Actions) |
| F7 | `three` declarada como dependencia sin usarse. | Baja | Resuelto |

## Producción y rendimiento

| # | Hallazgo | Sev. | Estado |
|---|---|---|---|
| P1 | Las imágenes de tours eran strings relativos (`"src/assets/..."`): funcionaban en desarrollo pero **no se incluían en el build** (verificado: `dist/` no las contenía). Además se rompían en `/tours/:id`. | Alta | Resuelto |
| P2 | Imágenes de ~94 MB en total (fotos de hasta 8000 px, fondo de papel de 27 MB). | Alta | Script incluido; **falta ejecutarlo** y actualizar referencias |
| P3 | La imagen del tour 6 (`/img/tripi-tropi.jpg`) no existe en el repositorio. | Media | Fallback visual; **falta la imagen real** |
| P4 | `index.html` con `lang="en"`, título `casa-del-silencio` y hoja de estilos cargada dos veces. | Baja | Resuelto |

## UI y experiencia de usuario

| # | Hallazgo | Sev. | Estado |
|---|---|---|---|
| U1 | Los campos de ingreso no tenían `label` (solo placeholder), ni mensajes de error propios. | Alta | Resuelto |
| U2 | El libro de tours tenía tamaño fijo 400×500: se desborda en móvil. Sin alternativa por teclado. | Alta | Resuelto (stretch + vista de lista) |
| U3 | Animaciones continuas (rayos WebGL, texto morphing) sin respetar `prefers-reduced-motion`; el texto morphing se leía cambiando en lectores de pantalla. | Media | Resuelto |
| U4 | `font-[Special_Elite]` apuntaba a una fuente que nunca se carga. | Baja | Resuelto (fuente del tema) |
| U5 | Botones sin foco visible. | Media | Resuelto en las pantallas tocadas |
| U6 | `.font-typewriter` aplica `filter: blur(0.3px)` y una animación de opacidad a todo el texto del libro, lo que reduce la legibilidad. | Media | **Pendiente**: decisión de diseño |
| U7 | No hay indicador de carga para las imágenes pesadas ni estados vacíos globales. | Baja | Pendiente |

## Seguridad

La aplicación es **solo frontend**: toda regla que se aplique en el navegador puede
saltearse. Los parches endurecen lo posible en el cliente, pero la seguridad real
requiere un backend.

| # | Hallazgo | Sev. | Estado |
|---|---|---|---|
| S1 | 20 vulnerabilidades en dependencias (2 críticas, 13 altas), incluidas `vite` y `react-router-dom`. | Alta | Resuelto (`npm audit` en 0; el CI lo exige) |
| S2 | Sin validación de entrada (nombre y email aceptaban cualquier texto). | Media | Resuelto (validación y normalización; React escapa la salida y no se usa `dangerouslySetInnerHTML`) |
| S3 | **La doble reserva solo se evita dentro del mismo navegador.** Las reservas están en `localStorage`, que el usuario puede editar y que no se comparte entre dispositivos. | Alta | **Pendiente: requiere backend** con restricción única en base de datos |
| S4 | No hay autenticación ni verificación de email: cualquiera puede reservar a nombre de otra persona. | Media | Pendiente (backend) |
| S5 | Datos personales guardados en el navegador (sessionStorage durante el flujo, localStorage en las reservas de prueba). | Media | Mitigado parcialmente (sessionStorage); se elimina al migrar a API |
| S6 | Sin cabeceras de seguridad (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`). | Media | Pendiente: se configuran en el hosting (ver abajo) |
| S7 | Sin limitación de frecuencia ni captcha para evitar reservas masivas automatizadas. | Media | Pendiente (backend) |

### Cabeceras recomendadas para el hosting

Punto de partida; validar en un entorno de prueba porque `react-pageflip` aplica estilos
en línea y eso obliga a permitirlos:

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

## No verificado

Este análisis se hizo leyendo el código y ejecutando lint, build y tests. **No se abrió
la aplicación en un navegador real**, por lo que conviene revisar manualmente:

- Que los rayos de luz (WebGL) sigan viéndose detrás del formulario de ingreso
  (se agregó `isolate` a la sección para fijar el orden de capas).
- El comportamiento del libro con `size="stretch"` en distintos anchos.
- El contraste real del texto sobre las texturas de papel.
- Navegación con teclado y lector de pantalla de punta a punta.
