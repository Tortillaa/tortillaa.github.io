// Convierte a webp sin pérdida los PNG de `public/images/projects/` y borra los originales: `npm run covers`.
import { glob, rm } from 'node:fs/promises';
import sharp from 'sharp';

for await (const png of glob('public/images/projects/**/*.png')) {
  await sharp(png).webp({ lossless: true, quality: 100, effort: 6 }).toFile(png.replace(/\.png$/, '.webp'));
  await rm(png);
  console.log(png);
}
