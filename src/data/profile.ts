import type { Localized } from '../lib/i18n';

// Fuente única de los datos personales. Para actualizar la web, se edita este archivo.
export const profile = {
  name: 'Aitor Pérez',
  nick: 'Tortillaa',
  /** Ubicación completa: sale en Contacto y en el pie. */
  location: { es: 'Barcelona, España', en: 'Barcelona, Spain' } as Localized,
  /** No sale en ninguna página: es la imagen al compartir un enlace de la web. */
  avatar: '/images/avatar.jpg',
  // `intro`, `openTo` y `skills` no salen ahora en ninguna página; se conservan por si vuelven.
  /** Sale en el titular del inicio. Si cambia, revisar también los títulos y descripciones de `src/lib/i18n.ts`. */
  role: 'Data Engineer',
  intro: {
    es: 'Uno software y análisis de datos para crear tecnología útil, desde Barcelona.',
    en: 'I bridge software and data analysis to build useful technology, from Barcelona.',
  } as Localized,
  /** Lo que hago ahora: sale en el inicio. */
  now: {
    work: { es: 'Trabajando en Foxize', en: 'Working at Foxize' } as Localized,
    study: { es: 'Estudiando en Monlau', en: 'Studying at Monlau' } as Localized,
    degree: { es: 'Máster en IA y Big Data', en: 'Master’s in AI & Big Data' } as Localized,
  },
  openTo: {
    es: 'Proyectos de automatización con IA y de datos, construidos con tecnologías nuevas.',
    en: 'AI automation and data projects, built with new technologies.',
  } as Localized,
  links: {
    linkedin: { label: 'LinkedIn', handle: 'in/aitor-pérez-2b070b2b1', url: 'https://www.linkedin.com/in/aitor-p%C3%A9rez-2b070b2b1' },
    github: { label: 'GitHub', handle: '@Tortillaa', url: 'https://github.com/Tortillaa' },
  },
};

/** Lo que sigo de cerca. Sale al final de la línea de tiempo de la trayectoria. */
export const interests: Localized[] = [
  { es: 'IA', en: 'AI' },
  { es: 'Big Data', en: 'Big Data' },
  { es: 'Automatización', en: 'Automation' },
  { es: 'Ciberseguridad', en: 'Cybersecurity' },
];

export const skills: { label: Localized; items: string | Localized }[] = [
  { label: { es: 'Lenguajes', en: 'Languages' }, items: 'Python · Java · JavaScript · TypeScript · SQL · HTML · CSS · XML' },
  { label: { es: 'Datos', en: 'Data' }, items: 'ETL · Python · Pandas · SQL · MySQL · Parquet' },
  { label: { es: 'Frontend y móvil', en: 'Frontend & mobile' }, items: 'React · React Native' },
  { label: { es: 'Backend y herramientas', en: 'Backend & tools' }, items: 'Node.js · Docker · Git · GitHub · GitLab' },
  {
    label: { es: 'Sistemas', en: 'Systems' },
    items: { es: 'Windows · Linux · Redes locales · Hardware', en: 'Windows · Linux · Local networks · Hardware' },
  },
  { label: { es: 'Herramientas de IA', en: 'AI tools' }, items: 'Claude Code · Cursor · Windsurf · GrokBot · Orca ADE' },
  { label: { es: 'Intereses', en: 'Interests' }, items: { es: interests.map((i) => i.es).join(' · '), en: interests.map((i) => i.en).join(' · ') } },
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'nativo', en: 'native' } },
  { name: { es: 'Catalán', en: 'Catalan' }, level: { es: 'nativo', en: 'native' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'First Certificate', en: 'First Certificate' } },
];
