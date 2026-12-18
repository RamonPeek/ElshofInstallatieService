import { site } from '../config/site';
export function GET() {
  const rules =
    import.meta.env.PUBLIC_SITE_INDEXABLE === 'false'
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\nDisallow: ${import.meta.env.BASE_URL}preview/\n`;
  return new Response(`${rules}Sitemap: ${site.url}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
