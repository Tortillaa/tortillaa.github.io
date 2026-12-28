// Recorta las fuentes de Fontsource a lo que usa la web y las guarda en `src/assets/fonts/`.
// Solo hay que ejecutarlo si se actualiza una fuente o hace falta otro peso o alfabeto: `npm run fonts`.
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');
// Los caracteres del subconjunto «latin» de Fontsource. Tiene que coincidir con el `unicode-range` de `src/styles/fonts.css`.
const latin =
  range(0x20, 0xff) + '\u0131\u0152\u0153\u02bb\u02bc\u02c6\u02da\u02dc\u0304\u0308\u0329' + range(0x2000, 0x206f) + '\u20ac\u2122\u2191\u2193\u2212\u2215\ufeff\ufffd';
// Lo que el navegador aplica sin pedirlo. Fuera quedan las variantes opcionales (ss01, tnum, zero…).
const features = ['ccmp', 'locl', 'mark', 'mkmk', 'kern', 'liga', 'rlig'];

const fonts = [
  // `calt` ajusta guiones y dos puntos a las mayúsculas y cifras de alrededor. El eje empieza en 400, el peso
  // por defecto; cortarlo también por arriba ahorra 2 KB más, pero redondea los trazos y el texto cambia un pelo.
  { pkg: '@fontsource-variable/inter', file: 'inter-latin-wght-normal', out: 'inter', keepFeatures: [...features, 'calt'], variationAxes: { wght: { min: 400, max: 900 } } },
  // En JetBrains Mono, `calt` son las ligaduras de código (`=>`, `!=`): pesan más que las letras y aquí no hay código.
  { pkg: '@fontsource/jetbrains-mono', file: 'jetbrains-mono-latin-400-normal', out: 'jetbrains-mono-400', keepFeatures: features },
  { pkg: '@fontsource/jetbrains-mono', file: 'jetbrains-mono-latin-500-normal', out: 'jetbrains-mono-500', keepFeatures: features },
];

const root = new URL('../', import.meta.url);
const outDir = new URL('src/assets/fonts/', root);
for (const { pkg, file, out, ...options } of fonts) {
  const original = await readFile(new URL(`node_modules/${pkg}/files/${file}.woff2`, root));
  // 0, 13 y 14: autoría y licencia, que la OFL pide conservar dentro del archivo.
  const font = await subsetFont(original, latin, { targetFormat: 'woff2', preserveNameIds: [0, 13, 14], ...options });
  await writeFile(new URL(`${out}.woff2`, outDir), font);
  await copyFile(new URL(`node_modules/${pkg}/LICENSE`, root), new URL(`${pkg.split('/')[1]}-OFL.txt`, outDir));
  console.log(`${out}.woff2: ${original.length} → ${font.length} bytes`);
}
