import type { Localized } from '../lib/i18n';

/** Las dos líneas de la trayectoria. */
export type Track = 'studies' | 'work';

/** Una etapa de una de las dos líneas. */
export interface Stage {
  /** Ancla de la etapa (`#etapa-<id>`). */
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
    id: 'sistemas',
    track: 'studies',
    period: { es: 'Grado medio · 2022–2024', en: 'Vocational degree · 2022–2024' },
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
    period: { es: 'Prácticas · jun 2023 – ene 2024', en: 'Internship · Jun 2023 – Jan 2024' },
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
    period: { es: 'Grado superior · 2024–2026', en: 'Higher vocational degree · 2024–2026' },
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
    id: 'data-engineer',
    track: 'work',
    period: { es: 'Prácticas · desde ene 2026', en: 'Paid internship · since Jan 2026' },
    title: { es: 'Data Engineer', en: 'Data Engineer' },
    place: { es: 'Foxize · FP Dual · Barcelona, híbrido', en: 'Foxize · Barcelona, hybrid' },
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
  {
    id: 'master',
    track: 'studies',
    period: { es: 'Máster · desde 2026', en: 'Master’s · since 2026' },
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
];

/**
 * Cronología compartida de las dos líneas. Cada fila es un momento: a la izquierda la etapa
 * de estudios y a la derecha la profesional que empieza durante ella (null si no empieza
 * ninguna). Una etapa actual sigue hasta la última fila. Para añadir una etapa: se crea en `stages` y se coloca aquí.
 */
export const timeline: [studies: string | null, work: string | null][] = [
  ['sistemas', 'auxiliar-tecnico'],
  ['desarrollo', 'data-engineer'],
  ['master', null],
];

export const stageById = (id: string) => stages.find((s) => s.id === id);
