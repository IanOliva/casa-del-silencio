# La Casa del Silencio

Aplicación web para reservar turnos en escape rooms de terror. Frontend en React 19, Vite 7,
React Router 7 y Tailwind CSS 4.

> **Estado:** el flujo completo de reserva funciona, pero las reservas se guardan en el
> navegador (`localStorage`). Para operar de verdad falta un backend; ver el
> [roadmap](docs/04-roadmap.md).

## Cómo ejecutarlo

Requiere Node 20.19 o superior (se probó con Node 22).

```bash
npm ci
npm run dev          # servidor de desarrollo
npm run test         # tests en modo watch
npm run test:run     # tests una sola vez (lo que ejecuta el CI)
npm run lint
npm run build
npm run optimizar:imagenes   # genera versiones .webp livianas de src/assets
```

## Flujo de la aplicación

`/` ingreso (nombre y email) → `/tours` catálogo → `/tours/:id` detalle →
`/reserva` fecha, horario y jugadores → `/confirmacion` código de reserva.

Cada paso exige el anterior (`src/components/RutasProtegidas.jsx`).

## Estructura

```
src/
  config/negocio.js      reglas configurables: horarios, descanso, antelación, días cerrados
  data/tours.js          catálogo de tours (datos de ejemplo)
  services/              lógica de reservas, sin React
    reservasService.js     reglas y validaciones al reservar
    reservasRepository.js  persistencia (hoy localStorage; reemplazable por una API)
    turnos.js              generación de horarios
  utils/                 validadores, fechas y formato
  context/ hooks/        estado del flujo de reserva (sessionStorage)
  pages/ components/     interfaz
docs/                    requisitos, auditoría, plan de pruebas y roadmap
```

## Configuración del negocio

Los horarios, el descanso entre turnos, la antelación mínima y los días cerrados están en
`src/config/negocio.js`. Duración, cantidad de jugadores y precio de cada tour están en
`src/data/tours.js`. **Los valores actuales son de ejemplo.**

## Documentación

1. [Requisitos](docs/01-requisitos.md)
2. [Auditoría del estado inicial](docs/02-auditoria.md)
3. [Plan de pruebas](docs/03-plan-de-pruebas.md)
4. [Roadmap](docs/04-roadmap.md)
