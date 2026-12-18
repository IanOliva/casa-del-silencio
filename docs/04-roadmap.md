# Roadmap

Las fases están ordenadas por dependencia. No se estiman fechas porque dependen de las
decisiones de negocio listadas en `01-requisitos.md`.

## Fase 0: base estable (esta serie de parches)

Flujo completo de reserva en el navegador, validaciones, guards, tests y CI,
dependencias sin vulnerabilidades y correcciones de accesibilidad.

## Fase 1: dejar el frontend listo para publicar

- [ ] Aplicar los parches y ejecutar `npm run optimizar:imagenes`; actualizar las referencias a `.webp` en `src/data/tours.js` y `src/index.css`, y borrar los originales.
- [ ] Proveer la imagen real del tour 6.
- [ ] Reemplazar los datos de ejemplo (duración, jugadores, precios, horarios) por los reales.
- [ ] Revisión manual en navegadores y móviles reales (lista en `02-auditoria.md`, sección "No verificado").
- [ ] Decidir qué hacer con el desenfoque del texto del libro (U6).
- [ ] Favicon y metadatos propios (hoy es el logo de Vite) y Open Graph.

**Listo cuando:** la carga inicial pesa pocos MB, el flujo se completa en móvil y escritorio, y no quedan datos de ejemplo.

## Fase 2: backend y reservas reales

Es la fase que habilita RF-07 y la mayor parte de la seguridad.

- [ ] API REST (por ejemplo Node con Fastify o Express) y base de datos relacional (PostgreSQL).
- [ ] Restricción `UNIQUE (tour_id, fecha, hora)` en reservas activas: la base de datos es quien evita la doble reserva.
- [ ] Reemplazar `reservasRepository` por un cliente HTTP con la misma interfaz (`listar`/`guardar`); el servicio y las páginas casi no cambian.
- [ ] Validación del lado servidor de todos los datos (se pueden reutilizar las reglas de `validadores.js`) y la misma lógica de horarios.
- [ ] Retención breve del turno mientras el cliente completa el formulario (por ejemplo 10 minutos).
- [ ] Limitación de frecuencia, CORS restringido, cabeceras de seguridad y registro de eventos.
- [ ] Verificación del email (enlace de confirmación) para evitar reservas a nombre de terceros.

**Listo cuando:** dos personas que reservan el mismo turno al mismo tiempo desde dispositivos distintos obtienen una confirmación y un conflicto.

## Fase 3: ciclo de vida de la reserva

- [ ] Email de confirmación y recordatorio (RF-10).
- [ ] Consulta, cancelación y reprogramación con código y token (RF-08, RF-09), según la política que defina el local.
- [ ] Seña o pago online, por ejemplo Mercado Pago, con webhooks y estados de pago (RF-11).

## Fase 4: operación del local

- [ ] Login de administración con roles y protección contra fuerza bruta.
- [ ] Calendario de turnos, bloqueos manuales y reservas hechas por teléfono.
- [ ] ABM de tours, horarios y precios, que reemplaza los archivos de configuración.
- [ ] Reportes básicos de ocupación.

## Fase 5: puesta en producción

- [ ] Política de privacidad y consentimiento explícito (Ley 25.326).
- [ ] Auditoría de accesibilidad WCAG 2.2 AA con `axe-core` y lector de pantalla.
- [ ] Pruebas end to end y de rendimiento en CI (ver `03-plan-de-pruebas.md`).
- [ ] Despliegue con HTTPS, cabeceras de seguridad, monitoreo de errores y respaldo de la base.
- [ ] Analítica respetuosa de la privacidad para medir el embudo de reserva.

## Mejoras opcionales

Lista de espera para turnos completos, reservas de grupos grandes, códigos de descuento,
reseñas, idioma inglés y TypeScript para tipar el modelo de reserva.
