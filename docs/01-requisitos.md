# Análisis de requisitos

Sistema web para que clientes reserven turnos en los escape rooms de La Casa del Silencio.

> Estado de cada requisito al finalizar esta serie de parches. Los valores de negocio
> (horarios, precios, capacidades) son **supuestos de ejemplo** y deben confirmarse
> con el local; se centralizan en `src/config/negocio.js` y `src/data/tours.js`.

## Actores

| Actor | Necesidad principal |
|---|---|
| Cliente | Ver los tours, elegir un turno disponible y recibir un código de reserva. |
| Operador del local | Ver qué turnos están reservados, bloquear horarios y gestionar cancelaciones. |
| Administrador | Mantener el catálogo de tours, horarios y precios. |

Hoy solo existe el rol Cliente.

## Requisitos funcionales

| ID | Requisito | Estado |
|---|---|---|
| RF-01 | El cliente se identifica con nombre y email, con validación de formato. | Implementado (sin verificar que el email le pertenezca) |
| RF-02 | Catálogo de tours con imagen, descripción, duración, jugadores, dificultad y precio. | Implementado (datos de ejemplo) |
| RF-03 | Página de detalle por tour, accesible por URL directa. | Implementado |
| RF-04 | Elegir fecha y horario viendo la disponibilidad real. | Implementado (disponibilidad local al navegador) |
| RF-05 | Elegir cantidad de jugadores dentro del rango del tour y ver el total. | Implementado |
| RF-06 | Confirmar la reserva y mostrar un código único con el resumen. | Implementado |
| RF-07 | Impedir la doble reserva del mismo turno. | **Parcial**: solo dentro de un mismo navegador; requiere backend |
| RF-08 | Consultar una reserva por código y email. | Pendiente |
| RF-09 | Cancelar o reprogramar una reserva. | Pendiente |
| RF-10 | Enviar email de confirmación y recordatorio. | Pendiente |
| RF-11 | Cobrar seña o pago total online. | Pendiente (requiere decisión de negocio) |
| RF-12 | Panel administrativo: tours, horarios, bloqueos, listado de reservas. | Pendiente |

## Reglas de negocio supuestas

1. Cada turno es **exclusivo de un grupo**: un tour no puede tener dos reservas en el mismo día y horario.
2. Los horarios salen de la duración del tour más un descanso de 30 min para resetear la sala, entre 14:00 y 23:00.
3. Se reserva con al menos 2 horas de antelación y hasta 60 días hacia adelante.
4. Los días de cierre son configurables (por defecto ninguno).
5. El total es `precioPorPersona × jugadores`, en ARS.

## Requisitos no funcionales

| ID | Requisito | Estado |
|---|---|---|
| RNF-01 | Accesibilidad WCAG 2.2 AA (etiquetas, foco visible, teclado, movimiento reducido). | Mejorado; falta auditoría con herramienta y lector de pantalla |
| RNF-02 | Rendimiento: carga inicial en pocos segundos en móvil. | **No cumplido** hasta optimizar imágenes (~94 MB en `src/assets`) |
| RNF-03 | Seguridad: validación en servidor, sin datos personales sensibles en el cliente, cabeceras HTTP seguras. | Pendiente (requiere backend) |
| RNF-04 | Privacidad: consentimiento y política según Ley 25.326 (Argentina). | Pendiente |
| RNF-05 | Compatibilidad: últimas dos versiones de Chrome, Firefox, Safari y Edge; móvil y escritorio. | Sin verificar en navegador real |
| RNF-06 | Mantenibilidad: lint, tests y CI en cada cambio. | Implementado |

## Preguntas abiertas para el dueño del local

1. ¿Un turno puede compartirse entre grupos distintos o es siempre privado?
2. ¿Se cobra seña o pago total online? ¿Con qué medio (por ejemplo Mercado Pago)?
3. ¿Cuál es la política de cancelación y reprogramación?
4. ¿Los horarios y precios varían por día de la semana o por temporada?
5. ¿Habrá más de una sede? ¿Se necesita más de un idioma?
6. ¿Quién operará el panel administrativo y con qué nivel de permisos?
7. ¿Hay edad mínima o restricciones de salud que deban aceptarse antes de reservar?
