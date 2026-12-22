// Genera versiones WebP livianas de las imagenes de src/assets.
//
// Uso:   npm run optimizar:imagenes
//
// Por cada imagen pesada crea un archivo .webp junto al original. No borra ni
// modifica los originales: una vez revisado el resultado, se actualizan las
// referencias (src/data/tours.js y src/index.css) y se eliminan los originales.
import { readdir, stat } from "node:fs/promises";
import { basename, extname, join, parse } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// fileURLToPath resuelve bien las rutas en Windows y los espacios en los nombres.
const RAIZ = fileURLToPath(new URL("../src/assets/", import.meta.url));
const EXTENSIONES = new Set([".jpg", ".jpeg", ".png"]);
const UMBRAL_BYTES = 300 * 1024;
// Ancho maximo por carpeta: las fotos de tours se muestran como mucho a ~900px.
const ANCHO_MAXIMO = { "tours-img": 1200, default: 1920 };

async function* recorrer(carpeta) {
  for (const entrada of await readdir(carpeta, { withFileTypes: true })) {
    const ruta = join(carpeta, entrada.name);
    if (entrada.isDirectory()) yield* recorrer(ruta);
    else yield ruta;
  }
}

const formatoMB = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

let totalAntes = 0;
let totalDespues = 0;

for await (const ruta of recorrer(RAIZ)) {
  if (!EXTENSIONES.has(extname(ruta).toLowerCase())) continue;
  const { size } = await stat(ruta);
  if (size < UMBRAL_BYTES) continue;

  const { dir, name } = parse(ruta);
  const destino = join(dir, `${name}.webp`);
  const carpeta = basename(dir);
  const ancho = ANCHO_MAXIMO[carpeta] ?? ANCHO_MAXIMO.default;

  await sharp(ruta)
    .resize({ width: ancho, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(destino);

  const { size: nuevo } = await stat(destino);
  totalAntes += size;
  totalDespues += nuevo;
  console.log(`${name}${extname(ruta)}: ${formatoMB(size)} -> ${formatoMB(nuevo)}`);
}

console.log(`\nTotal: ${formatoMB(totalAntes)} -> ${formatoMB(totalDespues)}`);
