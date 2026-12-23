<p><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/header-dark.svg"><img src=".github/assets/header-light.svg" width="100%" alt="Aitor Pérez — Portfolio · Astro · GitHub Pages"></picture></p>

**[tortillaa.github.io](https://tortillaa.github.io/)**

Portfolio de Aitor Pérez, Data Engineer y AI Engineer en Barcelona. Los protagonistas son los repos públicos de GitHub; la trayectoria se cuenta aparte, en dos líneas de tiempo: estudios y profesional. En español e inglés.

## Stack

- **Astro**: web estática, sin framework en el cliente (solo dos scripts pequeños: la galería de imágenes de los proyectos y el menú móvil).
- **CSS** propio: rejilla minimalista, animaciones con `@keyframes` y transiciones entre páginas con View Transitions. Respeta "reducir movimiento".
- **GitHub Pages**, publicado con GitHub Actions en cada push a `main`.

## Desarrollo

Requiere **Node.js 22.23.4 o superior** (lo exige Astro 7.4). El `.nvmrc` fija la línea 22: `nvm use`.

```bash
npm install
npm run dev      # http://localhost:4321/
npm run check    # tipos y plantillas
npm run build    # genera dist/
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Trabajo y estudios actuales, ciudad, idiomas, intereses, enlaces | `src/data/profile.ts` |
| Etapas y cronología de la trayectoria | `src/data/chapters.ts` |
| Proyectos con ficha propia | `src/data/projects.ts` |
| Textos de la interfaz (ES / EN) | `src/lib/i18n.ts` |
| Colores, tipografía, animaciones, móvil | `src/styles/global.css` |

Un repo público con el topic `portfolio` aparece solo en la web en el siguiente build, aunque no esté en `projects.ts`.
