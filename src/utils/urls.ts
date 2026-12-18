/** Keep internal links working both at the domain root and under a Pages repository path. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!base || !path.startsWith('/') || path.startsWith('//')) return path;
  if (path === base || path.startsWith(base + '/')) return path;
  return base + path;
}
