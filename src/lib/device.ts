/** Prefix a public/ asset path with the site base (works on Vercel "/" and GitHub Pages "/<repo>/"). */
export const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
