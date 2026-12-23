import { projectMeta, type ProjectMeta } from '../data/projects';

const USER = 'Tortillaa';
const TOPIC = 'portfolio';
/** Portada que cada repo guarda junto a su cabecera (4:3, 1200 × 900). */
const PREVIEW = '.github/assets/preview.png';

interface Repo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

export interface Project extends ProjectMeta {
  url: string;
  pushedAt?: string;
}

// Los repos se leen de GitHub una vez por build. Sin red o con el límite de la API agotado,
// la web se construye igual con los datos locales.
let reposPromise: Promise<Repo[]> | undefined;

function fetchRepos(): Promise<Repo[]> {
  reposPromise ??= (async () => {
    // En GitHub Actions hay un token que evita el límite de peticiones anónimas.
    const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env;
    const token = env?.GITHUB_TOKEN;
    try {
      const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'portfolio-build',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (!res.ok) throw new Error(`GitHub respondió ${res.status}`);
      return (await res.json()) as Repo[];
    } catch (error) {
      console.warn(`[projects] No se pudieron leer los repos de GitHub (${(error as Error).message}); uso solo los datos locales.`);
      return [];
    }
  })();
  return reposPromise;
}

// Si el repo tiene portada, es la URL del archivo; si no, o sin red, undefined.
// La imagen se descarga al compilar (`getImage` en `src/lib/images.ts`), no se enlaza a GitHub.
async function fetchPreview(repo: string): Promise<string | undefined> {
  const url = `https://raw.githubusercontent.com/${USER}/${repo}/HEAD/${PREVIEW}`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.ok ? url : undefined;
  } catch {
    return undefined;
  }
}

/** Las capturas locales mandan; si no hay, la portada del repo; si tampoco, `defaultCover`. */
async function withPreview(project: Project): Promise<Project> {
  if (project.images?.length) return project;
  const src = await fetchPreview(project.repo);
  if (!src) return project;
  return { ...project, images: [{ src, alt: { es: `Portada de ${project.repo}`, en: `${project.repo} cover` } }] };
}

let projectsPromise: Promise<Project[]> | undefined;

export function getProjects(): Promise<Project[]> {
  projectsPromise ??= (async () => {
    const repos = await fetchRepos();
    const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

    const local: Project[] = projectMeta.map((meta) => {
      const repo = byName.get(meta.repo.toLowerCase());
      return { ...meta, url: repo?.html_url ?? `https://github.com/${USER}/${meta.repo}`, pushedAt: repo?.pushed_at };
    });

    const known = new Set(projectMeta.map((p) => p.repo.toLowerCase()));
    const discovered: Project[] = repos
      .filter((r) => !r.fork && !r.archived && r.topics?.includes(TOPIC) && !known.has(r.name.toLowerCase()))
      .map((r) => ({
        slug: r.name.toLowerCase(),
        repo: r.name,
        stack: r.language ?? '',
        summary: { es: r.description ?? '', en: r.description ?? '' },
        url: r.html_url,
        pushedAt: r.pushed_at,
      }));

    return Promise.all([...local, ...discovered].map(withPreview));
  })();
  return projectsPromise;
}

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}
