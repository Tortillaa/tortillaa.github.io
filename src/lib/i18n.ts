export type Lang = 'es' | 'en';
export type PageId = 'home' | 'projects' | 'journey' | 'contact';
export type Localized<T = string> = Record<Lang, T>;

export const langs: Lang[] = ['es', 'en'];

const routes: Record<Lang, Record<PageId, string>> = {
  es: { home: '/', projects: '/proyectos/', journey: '/trayectoria/', contact: '/contacto/' },
  en: { home: '/en/', projects: '/en/projects/', journey: '/en/journey/', contact: '/en/contact/' },
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Ruta absoluta dentro de la web, con el `base` de Astro delante. */
export const href = (path: string) => `${base}${path}`;
export const pageUrl = (lang: Lang, page: PageId) => href(routes[lang][page]);
export const projectUrl = (lang: Lang, slug: string) => href(`${routes[lang].projects}${slug}/`);
export const other = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

/** Texto en el idioma pedido: acepta un string (igual en los dos) o un objeto { es, en }. */
export const tr = (value: string | Localized, lang: Lang) => (typeof value === 'string' ? value : value[lang]);


export const ui = {
  es: {
    meta: {
      description: 'Aitor Pérez (Tortillaa) — Data Engineer en Barcelona, con un máster en IA y Big Data en curso. Proyectos, trayectoria y contacto.',
    },
    nav: { home: 'Inicio', projects: 'Proyectos', journey: 'Trayectoria', contact: 'Contacto' },
    navLabel: 'Principal',
    menu: 'Menú',
    close: 'Cerrar',
    toggleLabel: 'Switch to English',
    skip: 'Saltar al contenido',
    home: {
      title: 'Aitor Pérez · Data Engineer',
      iam: 'Soy',
      see: 'Mira mis',
      projects: 'proyectos',
      or: 'o mi',
      journey: 'trayectoria',
      now: 'Trabajo',
      studies: 'Estudios',
      stack: 'Tecnologías',
      featured: 'Proyectos destacados',
      ask: '¿Colaboramos?',
      talk: 'Hablemos',
    },
    projects: {
      title: 'Proyectos · Aitor Pérez',
      heading: 'Proyectos',
      lead: 'Cada proyecto es un repositorio público, con su código y su historia.',
      github: 'Sigue mi actividad en GitHub',
      view: 'Ver la ficha',
      expand: 'Ampliar',
    },
    project: {
      eyebrow: 'Proyecto',
      repo: 'Ver el repositorio en GitHub',
      why: 'Por qué lo hice',
      stage: 'Etapa',
      updated: 'Último cambio',
      back: 'Todos los proyectos',
      gallery: 'Imágenes del proyecto',
      prev: 'Imagen anterior',
      next: 'Imagen siguiente',
    },
    journey: {
      title: 'Trayectoria · Aitor Pérez',
      heading: 'Trayectoria',
      present: 'Presente',
      studies: 'Estudios',
      work: 'Profesional',
      both: 'Estudios y trabajo',
      interests: 'Intereses',
    },
    contact: {
      title: 'Contacto · Aitor Pérez',
      talk: 'Hablemos por',
      code: 'Mi código está en',
      location: 'Ubicación',
      languages: 'Idiomas',
    },
    notFound: { title: 'Página no encontrada', text: 'Esta página no existe o se ha movido.', back: 'Volver al inicio' },
  },
  en: {
    meta: {
      description: 'Aitor Pérez (Tortillaa) — Data Engineer in Barcelona, currently doing a master’s in AI and Big Data. Projects, journey and contact.',
    },
    nav: { home: 'Home', projects: 'Projects', journey: 'Journey', contact: 'Contact' },
    navLabel: 'Main',
    menu: 'Menu',
    close: 'Close',
    toggleLabel: 'Cambiar a español',
    skip: 'Skip to content',
    home: {
      title: 'Aitor Pérez · Data Engineer',
      iam: 'I’m',
      see: 'See my',
      projects: 'projects',
      or: 'or my',
      journey: 'journey',
      now: 'Work',
      studies: 'Education',
      stack: 'Technologies',
      featured: 'Featured projects',
      ask: 'Want to work together?',
      talk: 'Let’s talk',
    },
    projects: {
      title: 'Projects · Aitor Pérez',
      heading: 'Projects',
      lead: 'Every project is a public repository, with its code and its history.',
      github: 'Follow my activity on GitHub',
      view: 'View the project',
      expand: 'Enlarge',
    },
    project: {
      eyebrow: 'Project',
      repo: 'View the repository on GitHub',
      why: 'Why I built it',
      stage: 'Stage',
      updated: 'Last change',
      back: 'All projects',
      gallery: 'Project images',
      prev: 'Previous image',
      next: 'Next image',
    },
    journey: {
      title: 'Journey · Aitor Pérez',
      heading: 'Journey',
      present: 'Present',
      studies: 'Education',
      work: 'Work',
      both: 'Education and work',
      interests: 'Interests',
    },
    contact: {
      title: 'Contact · Aitor Pérez',
      talk: 'Let’s talk on',
      code: 'My code lives on',
      location: 'Location',
      languages: 'Languages',
    },
    notFound: { title: 'Page not found', text: 'This page doesn’t exist or has moved.', back: 'Back to home' },
  },
} as const;
