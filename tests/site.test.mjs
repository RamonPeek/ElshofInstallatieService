import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
async function walk(dir) {
  const result = [];
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const name = path.join(dir, file.name);
    result.push(...(file.isDirectory() ? await walk(name) : [name]));
  }
  return result;
}
test('built pages have valid local references, metadata and JSON-LD', async () => {
  const base = (process.env.SITE_BASE_PATH || '').replace(/\/$/, '');
  const origin = process.env.SITE_URL || 'https://elshofinstallatieservice.nl';
  const pages = (await walk('dist')).filter((f) => f.endsWith('.html'));
  const projectFolders = (await readdir('src/content/projects', { withFileTypes: true })).filter(
    (f) => f.isDirectory(),
  );
  const published = await Promise.all(
    projectFolders.map((f) =>
      readFile(path.join('src/content/projects', f.name, 'index.md'), 'utf8'),
    ),
  );
  assert.equal(pages.length, 10 + published.filter((text) => /draft: false/.test(text)).length);
  const titles = new Set();
  const descriptions = new Set();
  for (const file of pages) {
    const html = await readFile(file, 'utf8');
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, file);
    assert.match(html, /<html lang="nl"/);
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title);
    assert.ok(!titles.has(title), file);
    titles.add(title);
    const description = html.match(/name="description" content="([^"]*)"/)?.[1];
    assert.ok(description);
    assert.ok(!descriptions.has(description), file);
    descriptions.add(description);
    assert.ok(html.includes(`rel="canonical" href="${origin}${base}/`), file);
    for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      const data = JSON.parse(match[1]);
      assert.ok(data['@graph'].some((n) => n['@type'] === 'HVACBusiness'));
      assert.ok(!match[1].includes('AggregateRating'));
    }
    for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      const reference = decodeURIComponent(match[1]);
      assert.ok(!base || reference.startsWith(base + '/'), `${file}: missing base in ${reference}`);
      const url = base ? reference.slice(base.length) : reference;
      if (!url) continue;
      const target = path.join('dist', url.endsWith('/') ? url + 'index.html' : url);
      assert.ok(await stat(target).catch(() => false), `${file}: ${url}`);
    }
  }
  assert.ok(!pages.some((p) => p.includes('preview')));
  const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
  assert.ok(!sitemap.includes('preview'));
  assert.ok(!sitemap.includes('voorbeeld'));
  assert.match(await readFile('dist/robots.txt', 'utf8'), /Sitemap: https:/);
});
