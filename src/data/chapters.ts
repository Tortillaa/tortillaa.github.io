import type { Localized } from '../lib/i18n';

export type Tag = 'desarrollo' | 'datos' | 'ia';

export const tagLabels: Record<Tag, Localized> = {
  desarrollo: { es: 'Desarrollo', en: 'Development' },
  datos: { es: 'Datos', en: 'Data' },
  ia: { es: 'IA', en: 'AI' },
};

/** Las dos líneas de la trayectoria. */
export type Track = 'studies' | 'work';

/** Una etapa de una de las dos líneas. */
export interface Stage {
  /** Ancla de la etapa (`#etapa-<id>`) y referencia desde los proyectos. */
  id: string;
  track: Track;
  period: Localized;
  title: Localized;
  place: Localized;
  text: Localized;
  bullets?: Localized[];
  /** Etapa actual: se marca como «Presente». */
  present?: boolean;
}

export const stages: Stage[] = [
  {
    id: 'origen',
    track: 'studies',
    period: { es: 'Infancia', en: 'Childhood' },
    title: { es: 'Origen', en: 'Origin' },
    place: { es: 'Scratch', en: 'Scratch' },
    text: {
      es: 'Desde pequeño tenía claro a qué me quería dedicar: empecé con juegos en Scratch y fui escalando, por eso me gusta estar al día con las tecnologías.',
      en: 'Ever since I was a kid I knew what I wanted to do: I started making games in Scratch and kept levelling up, which is why I like staying on top of new technology.',
    },
  },
  {
    id: 'sistemas',
    track: 'studies',
    period: { es: 'Grado medio', en: 'Vocational degree' },
    title: { es: 'Sistemas', en: 'Systems' },
    place: { es: 'Sistemas Microinformáticos y Redes · Torre de Malla', en: 'IT Systems and Networks · Torre de Malla' },
    text: {
      es: 'La base: Windows, Linux, redes locales y hardware.',
      en: 'The foundation: Windows, Linux, local networks and hardware.',
    },
  },
  {
    id: 'auxiliar-tecnico',
    track: 'work',
    period: { es: 'Primer empleo', en: 'First job' },
    title: { es: 'Auxiliar técnico', en: 'Technical assistant' },
    place: { es: 'MediaMarkt', en: 'MediaMarkt' },
    text: {
      es: 'Mi primera experiencia de cara al cliente, resolviendo problemas técnicos reales.',
      en: 'My first customer-facing role, solving real technical problems.',
    },
    bullets: [
      { es: 'Gestión y resolución de incidencias técnicas', en: 'Handling and resolving technical incidents' },
      { es: 'Gestión de facturas y documentación', en: 'Managing invoices and paperwork' },
      { es: 'Trabajo en equipo con tienda y servicio técnico', en: 'Teamwork between the store and the repair service' },
    ],
  },
  {
    id: 'desarrollo',
    track: 'studies',
    period: { es: 'Grado superior', en: 'Higher vocational degree' },
    title: { es: 'Desarrollo', en: 'Development' },
    place: {
      es: 'Desarrollo de Aplicaciones Multiplataforma · Escola del Treball',
      en: 'Cross-platform App Development · Escola del Treball',
    },
    text: {
      es: 'Estudié Desarrollo de Aplicaciones Multiplataforma con React y Java. Eso me dio una base lógica sólida sobre cómo se construye software.',
      en: 'I studied Cross-platform App Development with React and Java, which gave me a solid, logical grounding in how software is built.',
    },
  },
  {
    id: 'practicas',
    track: 'work',
    period: { es: 'Prácticas', en: 'Internship' },
    title: { es: 'De las prácticas a los datos', en: 'From internship to data' },
    place: { es: 'Foxize · Barcelona, híbrido', en: 'Foxize · Barcelona, hybrid' },
    text: {
      es: 'Entré en Foxize en prácticas y me pasé a la ingeniería de datos.',
      en: 'I joined Foxize as an intern and moved into data engineering.',
    },
  },
  {
    id: 'master',
    track: 'studies',
    period: { es: 'Máster', en: 'Master’s' },
    title: { es: 'IA y Big Data', en: 'AI and Big Data' },
    place: {
      es: 'Máster FP en Inteligencia Artificial y Big Data · Monlau',
      en: 'Master’s in Artificial Intelligence and Big Data · Monlau',
    },
    text: {
      es: 'Matemáticas aplicadas al Big Data para entender cómo funcionan sus algoritmos, redes neuronales y una exploración de los modelos de IA actuales. El objetivo: conocer a fondo las herramientas que ofrecen los distintos proveedores de IA, porque en estas tecnologías siempre hay que estar a la última.',
      en: 'Mathematics applied to Big Data to understand how its algorithms work, neural networks and a hands-on look at today’s AI models. The goal: knowing the tools offered by the different AI providers inside out, because with these technologies you always have to stay on the cutting edge.',
    },
    present: true,
  },
  {
    id: 'data-engineer',
    track: 'work',
    period: { es: 'Empleo', en: 'Job' },
    title: { es: 'Data Engineer', en: 'Data Engineer' },
    place: { es: 'Foxize · Barcelona, híbrido', en: 'Foxize · Barcelona, hybrid' },
    text: {
      es: 'Diseño procesos ETL que convierten datos en bruto en ideas claras para tomar decisiones.',
      en: 'I design ETL processes that turn raw data into clear insights for decision-making.',
    },
    bullets: [
      { es: 'Diseño y ejecución de procesos ETL con Python y SQL', en: 'Designing and running ETL processes with Python and SQL' },
      {
        es: 'Optimización de flujos poco eficientes hacia pipelines ETL reutilizables',
        en: 'Turning inefficient workflows into reusable ETL pipelines',
      },
      { es: 'Bases técnicas para procesos de datos escalables y mantenibles', en: 'Technical foundations for scalable, maintainable data processes' },
    ],
    present: true,
  },
];

/**
 * Cronología compartida de las dos líneas. Cada fila es un momento: a la izquierda la etapa
 * de estudios y a la derecha la profesional que ocurren a la vez (null si esa línea no tiene
 * nada en ese momento). Para añadir una etapa: se crea en `stages` y se coloca aquí.
 */
export const timeline: [studies: string | null, work: string | null][] = [
  ['origen', null],
  ['sistemas', 'auxiliar-tecnico'],
  ['desarrollo', 'practicas'],
  ['master', 'data-engineer'],
];

export const stageById = (id: string) => stages.find((s) => s.id === id);
