/**
 * Resolves a public/ asset path against Vite's configured base URL so the app
 * works identically on root domains (Vercel/local) and subpaths (GitHub Pages).
 */
export function asset(path) {
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
