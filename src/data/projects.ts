import type { Localized } from "@/i18n/config";

// Copy from docs/content.md ("Projects"). To add a project, add one object
// to PROJECTS; to announce one, add it to UPCOMING.

export type Project = {
  id: string;
  title: Localized;
  text: Localized;
  /** Shown in mono under the text: "Vite · React · ...". */
  stack: readonly string[];
  /** A file in public/. The alt text describes the screenshot. */
  image: { src: string; width: number; height: number; alt: Localized };
  /** Each link is optional: a missing one hides its button. */
  demo?: string;
  code?: string;
};

export type UpcomingProject = { id: string; title: Localized; text: Localized };

export const PROJECTS: readonly Project[] = [
  {
    id: "strom",
    title: {
      en: "Strom S.A.S. website",
      es: "Sitio web de Strom S.A.S.",
    },
    text: {
      en: "A bilingual website for Strom S.A.S., an industrial automation company in Bogotá. A freelance project I took from spec to deploy with AI-assisted development, with a contact form, accessibility tests and Lighthouse checks in CI.",
      es: "Un sitio web bilingüe para Strom S.A.S., una empresa de automatización industrial en Bogotá. Un proyecto freelance que llevé de la especificación al despliegue con desarrollo asistido por IA, con formulario de contacto, pruebas de accesibilidad y Lighthouse en CI.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Cloudflare Pages"],
    image: {
      src: "/projects/strom.webp",
      width: 1040,
      height: 650,
      alt: {
        en: 'Home page of the Strom website in Spanish: a teal hero with the headline "Permítanos ser su mejor aliado." and a photo of industrial control equipment.',
        es: 'Página de inicio del sitio de Strom en español: un encabezado verde azulado con el título "Permítanos ser su mejor aliado." y una foto de equipos de control industrial.',
      },
    },
    // No demo until strom.com.co moves to the new site; the repo is private.
  },
  {
    id: "attention-game",
    title: {
      en: "Attention training game",
      es: "Juego de entrenamiento de atención",
    },
    text: {
      en: "A cognitive training web app I built for my parents. Difficulty adapts to each player with a staircase algorithm, and peripheral traffic-sign stimuli train divided attention.",
      es: "Una app web de entrenamiento cognitivo que hice para mis papás. La dificultad se adapta a cada jugador con un algoritmo de escalera, y estímulos periféricos con señales de tránsito entrenan la atención dividida.",
    },
    stack: ["Vite", "React", "TypeScript", "Cloudflare Workers"],
    image: {
      src: "/projects/attention-game.webp",
      width: 1040,
      height: 650,
      alt: {
        en: "Start screen of the attention training game, with a large Play button.",
        es: "Pantalla de inicio del juego de entrenamiento de atención, con un botón grande de Jugar.",
      },
    },
    demo: "https://juego-atencion.zrmartinezg.workers.dev/",
    code: "https://github.com/Rocio01/juego-atencion",
  },
];

// Empty until the next project has real copy in docs/content.md.
export const UPCOMING: readonly UpcomingProject[] = [];
