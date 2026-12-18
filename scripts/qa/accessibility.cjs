const { chromium } = require('playwright-core');
const AxeBuilder = require(process.cwd() + '/node_modules/@axe-core/playwright').default;
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    args: ['--no-sandbox'],
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  const results = [];
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      '/',
      '/diensten/',
      '/diensten/warmtepompen/',
      '/diensten/airconditioning/',
      '/diensten/service-onderhoud/',
      '/projecten/',
      '/over-ons/',
      '/contact/',
      '/privacyverklaring/',
    ]) {
      await page.goto('http://127.0.0.1:4322' + path);
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      results.push({
        width,
        path,
        violations: result.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.target),
        })),
      });
    }
  }
  fs.writeFileSync('docs/accessibility-results.json', JSON.stringify(results, null, 2));
  await browser.close();
  console.log(
    JSON.stringify(
      results.filter((r) => r.violations.length),
      null,
      2,
    ),
  );
})();
