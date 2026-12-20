// Images are bundled by Vite (hashed, cached). Look one up by project slug and file name.
const all = import.meta.glob('./assets/projects/*/*.webp', { eager: true, import: 'default' });
export const img = (slug, file) => all[`./assets/projects/${slug}/${file}.webp`];
