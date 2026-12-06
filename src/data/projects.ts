export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  year?: number;
  githubUrl: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Toko Kita',
    description: 'Inventory management app for small shops.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    year: 2024,
    githubUrl: 'https://github.com/Velubby/tokokita_app',
  },
  {
    id: 2,
    title: 'oiya',
    description: 'Private offline app for notes, photos, and places.',
    tech: ['Flutter', 'Dart', 'Hive'],
    year: 2026,
    githubUrl: 'https://github.com/Velubby/oiya',
  },
  {
    id: 3,
    title: 'Belutique',
    description: 'E-commerce storefront for a grilled-eel shop.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    year: 2025,
    githubUrl: 'https://github.com/Velubby/belutique',
    demoUrl: 'https://velubby.github.io/belutique/',
  },
  {
    id: 4,
    title: 'GGWP Weather',
    description: 'Weather app with AI-generated city facts.',
    tech: ['React', 'TypeScript', 'Weather API'],
    year: 2025,
    githubUrl: 'https://github.com/Velubby/etl-weather',
  },
  {
    id: 5,
    title: 'Sora',
    description: 'Discord assistant bot with slash commands and anime tracking.',
    tech: ['Go', 'Discord API', 'Firebase'],
    year: 2026,
    githubUrl: 'https://github.com/Velubby/discord-assistant',
  },
  {
    id: 6,
    title: 'WA Assistant',
    description: 'WhatsApp anti-delete bot with media archiving.',
    tech: ['Rust', 'WhatsApp', 'Postgres'],
    year: 2026,
    githubUrl: 'https://github.com/Velubby/wa-assistant',
  },
];
