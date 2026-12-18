const { chromium } = require('playwright-core');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage();
  const results = [];
  for (const [code, body, expected] of [
    [200, { ok: true }, 'ontvangen'],
    [503, { ok: false }, 'niet gelukt'],
    [200, { ok: false }, 'niet gelukt'],
  ]) {
    await page.goto('http://127.0.0.1:4322/contact/?dienst=warmtepompen');
    await page.locator('#name').fill('Browser Test');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#message').fill('Uitsluitend een lokale browsertest.');
    await page
      .locator('form')
      .evaluate((f) => (f.dataset.endpoint = 'https://form-test.invalid/submit'));
    await page.route('https://form-test.invalid/submit', (route) =>
      route.fulfill({ status: code, contentType: 'application/json', body: JSON.stringify(body) }),
    );
    await page.locator('button[type=submit]').click();
    await page.waitForFunction(
      (text) => document.querySelector('#form-status').textContent.includes(text),
      expected,
    );
    if (expected === 'niet gelukt' && (await page.locator('#message').inputValue()) === '')
      throw Error('input not retained');
    results.push({ code, body, expected, passed: true });
  }
  await page.goto('http://127.0.0.1:4322/contact/');
  await page.locator('button[type=submit]').click();
  if (!(await page.locator('#name').evaluate((e) => !e.validity.valid)))
    throw Error('required validation');
  results.push({ requiredFields: true });
  const nojs = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const p = await nojs.newPage();
  await p.goto('http://127.0.0.1:4322/');
  await p.locator('.mobile-nav summary').click();
  await p
    .getByRole('navigation', { name: 'Mobiele navigatie' })
    .getByRole('link', { name: 'Contact', exact: true })
    .click();
  if (!p.url().includes('/contact/')) throw Error('nojs menu');
  results.push({ noJavaScriptNavigation: true });
  fs.writeFileSync(
    'docs/form-results.json',
    JSON.stringify({ results, externalRequests: 'Mocked only. No email delivered.' }, null, 2),
  );
  await browser.close();
})();
