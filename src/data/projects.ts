import type { Localized } from '../lib/i18n';

/** Portada de los proyectos que aún no tienen capturas. */
export const defaultCover = '/images/projects/default.svg';

/** Una captura del proyecto: ruta dentro de `public/` (una sola o una por idioma) y texto alternativo. */
export interface ProjectImage {
  src: string | Localized;
  alt: Localized;
}

export interface ProjectMeta {
  slug: string;
  /** Nombre del repo en github.com/Tortillaa. */
  repo: string;
  /**
   * Capturas del proyecto (4:3), en `public/images/projects/<slug>/`.
   * La primera es la portada de la rejilla; en la ficha se ven todas en diapositivas.
   * Sin capturas se usa la portada del repo (`.github/assets/preview.png`) y, si no tiene, `defaultCover`.
   */
  images?: ProjectImage[];
  stack: string;
  /** Una frase: sale en la rejilla y al principio de la ficha. */
  summary: Localized;
  /** Los bloques de la ficha: tres o cuatro, con un título corto y un par de frases. */
  sections?: { title: Localized; text: Localized }[];
  /** Nota al final de la ficha. Con `project` (un slug), la frase termina en un enlace a ese proyecto. */
  note?: { title: Localized; text: Localized; project?: string };
  /** Sale en el inicio. */
  featured?: boolean;
}

// Las portadas de los proyectos van siempre en inglés, también en la web en español. Por eso factory, skills
// y mcp usan una copia local traducida en vez de la de su repo. La de la propia web
// es una captura del inicio, una por idioma: hay que rehacerla cuando cambie el diseño.
// Van en webp sin pérdida (`npm run covers` convierte los PNG): con texto y colores planos pesan menos que
// en avif o en webp con pérdida, y a 1200 px ya se ven nítidas en cualquier pantalla. Están en `public/` para
// que su URL no lleve hash: un HTML cacheado (10 minutos) sigue encontrando la portada tras un despliegue.
// Proyectos con ficha propia. Un repo público con el topic `portfolio` que no esté aquí
// también aparece en la web, con su descripción de GitHub y una portada genérica.
export const projectMeta: ProjectMeta[] = [
  {
    slug: 'prz-factory',
    featured: true,
    repo: 'prz-factory',
    images: [{ src: '/images/projects/prz-factory/cover.webp', alt: { es: 'Portada de prz-factory', en: 'prz-factory cover' } }],
    stack: 'Node.js ≥22 · ESM · 0 deps',
    summary: {
      es: 'Meta-harness de uso personal para agentes de código, con un tablero kanban local sobre el que trabajan los agentes.',
      en: 'A personal meta-harness for coding agents, built around a local kanban board the agents work on.',
    },
    sections: [
      {
        title: { es: 'Qué hace', en: 'What it does' },
        text: {
          es: 'Le cuento una idea al Spec Writer y la afinamos hablando hasta que queda clara. Después pasa al resto de agentes, que la programan, la revisan y la llevan a main.',
          en: 'I tell the Spec Writer an idea and we talk it through until it is clear. Then it goes to the other agents, who build it, review it and take it to main.',
        },
      },
      {
        title: { es: 'Cómo lo probé', en: 'How I tested it' },
        text: {
          es: 'Con agentes reales, en su propio repositorio: un cambio pequeño pasó de la idea a main sin que yo interviniera. Después hice prz-\u2060mcp con ella.',
          en: 'With real agents, in its own repository: a small change went from idea to main without me stepping in. I then used it to build prz-\u2060mcp.',
        },
      },
      {
        title: { es: 'Quién decide', en: 'Who decides' },
        text: {
          es: 'Un merge gate solo deja pasar lo que aprobó la revisión y distingue si afecta al negocio. Si no afecta, llega solo a main; si afecta o es un cambio grande, espera mi aprobación.',
          en: 'A merge gate only lets through what the review approved and checks whether it affects the business. If not, it lands on main by itself; if it does, or it is a big change, it waits for my approval.',
        },
      },
    ],
    note: {
      title: { es: '* Solo para uso personal.', en: '* For personal use only.' },
      text: {
        es: 'Hay cambios que llegan a main sin que los revise una persona. En el software de una empresa sería una mala práctica: ahí siempre tiene que revisarlos alguien.',
        en: 'Some changes reach main without a person reviewing them. In company software that would be bad practice: there, someone always has to review them.',
      },
    },
  },
  {
    slug: 'tortillaa-github-io',
    repo: 'tortillaa.github.io',
    images: [
      {
        src: { es: '/images/projects/tortillaa-github-io/cover-es.webp', en: '/images/projects/tortillaa-github-io/cover-en.webp' },
        alt: { es: 'Inicio de tortillaa.github.io', en: 'tortillaa.github.io home page' },
      },
    ],
    stack: 'Astro · GitHub Pages',
    summary: {
      es: 'Esta web: creada con Claude a partir de un design book hecho en Artifacts.',
      en: 'This site: created with Claude from a design book made in Artifacts.',
    },
    sections: [
      {
        title: { es: 'Qué hace', en: 'What it does' },
        text: {
          es: 'Reúne mis proyectos y mi trayectoria, en español e inglés. Los proyectos se leen de GitHub cada vez que se publica la web.',
          en: 'It brings together my projects and my journey, in Spanish and English. The projects are read from GitHub every time the site is published.',
        },
      },
      {
        title: { es: 'Cómo está hecha', en: 'How it’s built' },
        text: {
          es: 'Primero hice un design book en Artifacts, con el diseño de cada página, y a partir de él se creó la web con Claude. Usa Astro y CSS, y se publica en GitHub Pages.',
          en: 'I started with a design book in Artifacts, covering the design of every page, and the site was created from it with Claude. It uses Astro and CSS, and is published on GitHub Pages.',
        },
      },
      {
        title: { es: 'Qué he cuidado', en: 'What I focused on' },
        text: {
          es: 'Que el contenido sea lo primero: poco texto, pocos colores y solo las animaciones que ayudan. Se adapta al móvil y respeta la opción de reducir movimiento.',
          en: 'Putting content first: little text, few colours and only the animations that help. It adapts to mobile and honours the reduced motion setting.',
        },
      },
    ],
  },
  {
    slug: 'prz-skills',
    repo: 'prz-skills',
    images: [{ src: '/images/projects/prz-skills/cover.webp', alt: { es: 'Portada de prz-skills', en: 'prz-skills cover' } }],
    stack: 'Agent Skills · Markdown',
    summary: {
      es: 'Colección personal de skills para agentes de código, encadenadas en un flujo que va de la idea a la revisión.',
      en: 'A personal collection of skills for coding agents, chained into a workflow that goes from the idea to the review.',
    },
    sections: [
      {
        title: { es: 'Qué hace', en: 'What it does' },
        text: {
          es: 'Aplica el principio del Spec-\u2060Driven Development: primero se define qué hay que hacer y después se programa. Cinco skills guían al agente en cada paso, de la idea a la revisión.',
          en: 'It applies the principle behind Spec-\u2060Driven Development: first define what needs doing, then build it. Five skills guide the agent at every step, from the idea to the review.',
        },
      },
      {
        title: { es: 'Por dónde empieza', en: 'Where it starts' },
        text: {
          es: 'Con grillme: me hace preguntas sobre la idea, una a una, y documenta las respuestas. Ese documento es la referencia que usa después el agente para desarrollar.',
          en: 'With grillme: it asks me about the idea, one question at a time, and documents the answers. That document is the reference the agent then builds from.',
        },
      },
      {
        title: { es: 'Cómo encajan', en: 'How they fit together' },
        text: {
          es: 'Se pasan el trabajo con archivos markdown. Cada decisión, criterio y tarea tiene un identificador fijo, así que cada paso se puede rastrear hasta el anterior.',
          en: 'They hand work to each other through markdown files. Every decision, criterion and task has a fixed ID, so each step can be traced back to the previous one.',
        },
      },
      {
        title: { es: 'Cómo se revisa', en: 'How work is reviewed' },
        text: {
          es: 'La última skill compara lo programado con el plan y con las decisiones iniciales, y da un GO o un NO GO con pruebas.',
          en: 'The last skill compares what was built with the plan and the initial decisions, and gives a GO or NO GO with evidence.',
        },
      },
    ],
    note: {
      title: { es: 'Aquí empezó todo.', en: 'This is where it started.' },
      text: {
        es: 'Fue mi primera toma de contacto con el desarrollo con agentes de IA, e inspiró buena parte de',
        en: 'It was my first step into building with AI agents, and it inspired much of',
      },
      project: 'prz-factory',
    },
  },
  {
    slug: 'prz-mcp',
    featured: true,
    repo: 'prz-mcp',
    images: [{ src: '/images/projects/prz-mcp/cover.webp', alt: { es: 'Portada de prz-mcp', en: 'prz-mcp cover' } }],
    stack: 'Python · DuckDB · MCP',
    summary: {
      es: 'Servidor MCP que deja que un agente de IA consulte ficheros Parquet y CSV con SQL de solo lectura.',
      en: 'An MCP server that lets an AI agent query Parquet and CSV files with read-only SQL.',
    },
    sections: [
      {
        title: { es: 'Qué hace', en: 'What it does' },
        text: {
          es: 'Convierte ficheros Parquet y CSV locales en tablas de DuckDB. Un agente como Claude Code las explora y escribe sus propias consultas.',
          en: 'It turns local Parquet and CSV files into DuckDB tables. An agent like Claude Code explores them and writes its own queries.',
        },
      },
      {
        title: { es: 'Cómo lo probé', en: 'How I tested it' },
        text: {
          es: 'Con los datos abiertos de Bicing, en Barcelona. El agente encontró la hora punta, las 18:00, y detectó que faltaba casi un 10 % de los datos. Comprobé sus respuestas aparte con DuckDB.',
          en: 'With Barcelona’s open Bicing data. The agent found the busiest time, 18:00, and noticed that almost 10% of the data was missing. I checked its answers separately with DuckDB.',
        },
      },
      {
        title: { es: 'Por qué es seguro', en: 'Why it’s safe' },
        text: {
          es: 'Solo admite consultas SELECT. No puede modificar los datos, salir a la red ni leer ficheros de fuera de la carpeta de datos.',
          en: 'It only accepts SELECT queries. It can’t change the data, reach the network or read files outside the data folder.',
        },
      },
    ],
    note: {
      title: { es: 'Hecho con agentes de IA.', en: 'Built with AI agents.' },
      text: {
        es: 'Lo desarrollé con mi propio meta-harness,',
        en: 'I developed it with my own meta-harness,',
      },
      project: 'prz-factory',
    },
  },
];
