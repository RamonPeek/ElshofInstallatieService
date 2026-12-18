const { chromium } = require('playwright-core');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROME_PATH,
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const routes = ['/', '/diensten/warmtepompen/', '/projecten/', '/contact/'];
  const checks = [];
  fs.mkdirSync('docs/screenshots', { recursive: true });
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      const response = await page.goto('http://127.0.0.1:4322' + route);
      await page.waitForLoadState('networkidle');
      await page.evaluate(() => document.fonts.ready);
      await page.locator('img').evaluateAll((imgs) => imgs.forEach((i) => (i.loading = 'eager')));
      await page.waitForFunction(() =>
        Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0),
      );
      checks.push({
        width,
        route,
        status: response.status(),
        overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        broken: await page
          .locator('img')
          .evaluateAll((imgs) =>
            imgs.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src),
          ),
      });
      if ([390, 1440].includes(width)) {
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 650) {
            scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 80));
          }
          scrollTo(0, 0);
        });
      }
      if ([390, 1440].includes(width))
        await page.screenshot({
          path: `docs/screenshots/${route === '/' ? 'home' : route.split('/')[1]}-${width}.png`,
          fullPage: true,
        });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:4322/');
  await page.locator('.mobile-nav summary').click();
  await page
    .getByRole('navigation', { name: 'Mobiele navigatie' })
    .getByRole('link', { name: 'Warmtepompen', exact: true })
    .click();
  if (!page.url().includes('warmtepompen')) throw Error('Mobile navigation');
  await page.goto('http://127.0.0.1:4322/contact/?dienst=airconditioning');
  if ((await page.locator('#service').inputValue()) !== 'airconditioning')
    throw Error('service preselect');
  await page.goto('http://127.0.0.1:4322/contact/?dienst=invalid');
  if ((await page.locator('#service').inputValue()) !== '') throw Error('invalid service');
  await page.goto('http://127.0.0.1:4321/preview/galerij/');
  await page.locator('[data-filter=airconditioning]').click();
  if ((await page.locator('.prose [data-category]:visible').count()) !== 2)
    throw Error('category filter');
  await page.locator('[data-filter=all]').click();
  if ((await page.locator('.prose [data-category]:visible').count()) !== 4)
    throw Error('reset filter');
  await page.locator('[data-gallery]').first().click();
  if (!(await page.locator('dialog').evaluate((d) => d.open))) throw Error('lightbox');
  await page.keyboard.press('ArrowRight');
  if ((await page.locator('[data-counter]').textContent()) !== '2 / 2') throw Error('gallery next');
  await page.keyboard.press('Escape');
  if (await page.locator('dialog').evaluate((d) => d.open)) throw Error('escape');
  if (
    !(await page
      .locator('[data-gallery]')
      .first()
      .evaluate((e) => e === document.activeElement))
  )
    throw Error('focus restore');
  await page.screenshot({ path: 'docs/screenshots/galerij-390.png', fullPage: true });
  fs.writeFileSync(
    'docs/browser-results.json',
    JSON.stringify(
      {
        checks,
        errors,
        interactions: [
          'project filters and reset',
          'mobile navigation',
          'service selection',
          'invalid service rejection',
          'gallery open, next, escape, focus restore',
        ],
      },
      null,
      2,
    ),
  );
  await browser.close();
  if (errors.length || checks.some((c) => c.overflow || c.broken.length || c.status !== 200))
    process.exit(1);
})();
