# Kwaliteitscontrole — 18 december 2026

## Uitgevoerd

- Astro 7.5.2, strict TypeScript: `npm run check`, 0 fouten, 0 waarschuwingen, 0 hints.
- Productiebuild: `npm run build`, 10 pagina’s. Dynamische projectroute aanwezig; geen ongecontroleerde cases gepubliceerd. Lokale preview is uitgesloten van de build.
- `npm test`: gedeelde formuliervalidatie, spamveld, ongeldige dienst, e-mail, lengtegrenzen en draftselectie. Daarnaast buildcontrole van interne links en bestanden, één H1, unieke titles/descriptions, canonicals, parseerbare JSON-LD, sitemap en robots. Alle controles geslaagd.
- Dependency-audit na beveiligingsupdate: 0 kwetsbaarheden. `css-what` is via override naar 8.1+ gebracht; build en types daarna opnieuw gecontroleerd.
- Chromium: homepage, warmtepomppagina, projecten en contact op 320, 375, 390, 768, 1024, 1440 en 1920 px. Geen horizontale overflow, ontbrekende afbeeldingen of JavaScript-runtimefouten. Resultaten: `browser-results.json`.
- Desktop- en mobiele screenshots van homepage, dienst, projecten en contact in `screenshots/`. Visueel geïnspecteerd. Voor volledige screenshots is eerst gescrold zodat lazy-loaded foto’s en content-visibility ook buiten de oorspronkelijke viewport gerenderd zijn.
- Mobiele navigatie met en zonder JavaScript, dienstselectie via queryparameter, afwijzing van onbekende dienst, lokale projectfilters en reset gecontroleerd.
- Galerij: vergroten, volgende afbeelding via toetsenbord, Escape en focusherstel gecontroleerd in `/preview/galerij/`. Native dialog verzorgt modaliteit en focusbegrenzing; vorige/volgende knoppen, teller, bijschrift en swipeondersteuning zijn geïmplementeerd.
- Formulier: verplichte invoer; clientafhandeling van 200/ok:true, 503 en 200/ok:false getest met onderschepte requests. Invoer blijft behouden na fouten. Navigatie zonder JavaScript getest. Er zijn geen externe aanvragen of e-mails verstuurd. Zie `form-results.json`.
- axe WCAG A/AA-audit: negen productiepagina’s op 390 en 1440 px, 0 gevonden overtredingen. Zie `accessibility-results.json`. Dit is geen volledige handmatige WCAG-certificering.

## Gemeten Lighthouse, lokale productiebuild

Mobiele standaardconfiguratie van Lighthouse 13.9, Chromium, loopbackserver. Definitieve homepage-meting in `lighthouse-mobile.json`:

| Onderdeel      | Score |
| -------------- | ----: |
| Performance    |   100 |
| Accessibility  |   100 |
| Best Practices |   100 |
| SEO            |   100 |

LCP: **1,4 s**. CLS: **0**. Total Blocking Time: **0 ms**. Dit zijn laboratoriumwaarden van één lokale run, geen garanties voor de uiteindelijke hosting. INP is niet als veldwaarde gemeten. Live Core Web Vitals en Search Console zijn pas na publicatie te controleren. Er is geen afzonderlijke desktop-Lighthouse-score gerapporteerd.

## Nog niet live te verifiëren

- Echte formulierbackend, server-side validatie, rate limiting, provideruitval en aflevering. De serverinterface en voorwaarden zijn beschreven in `formulier.md`; standaard is expliciete e-mailvoorbereiding actief.
- Hostingniveau 301’s, canonieke host, HTTP-404, caching en HTTPS-headers. Regels zijn voorbereid maar niet op een externe server uitgevoerd.
- Structured data is lokaal als JSON geparseerd en op aanwezigheid gecontroleerd. Er is geen online Rich Results- of Schema.org-validatorrapport; schema’s bevatten uitsluitend bekende bedrijfsgegevens, geen beoordelingen.
- Fysieke touch/swipe op echte iOS/Android-apparaten, uitgebreide screenreadertest en handmatige WCAG-audit.
- Foto- en portretrechten, privacybeleid en projectgegevens: zie `livegang.md`.

## Herhalen

Start development op poort 4321 en preview van `dist` op poort 4322. De QA-scripts staan in `scripts/qa/` en gebruiken `playwright-core` uit de axe-devtooling. Geef `CHROME_PATH` de absolute locatie van een geïnstalleerde Chromium-binary. Voer ze vanuit de projectroot uit:

```sh
CHROME_PATH=/pad/naar/chromium node scripts/qa/browser.cjs
CHROME_PATH=/pad/naar/chromium node scripts/qa/accessibility.cjs
CHROME_PATH=/pad/naar/chromium node scripts/qa/form.cjs
CHROME_PATH=/pad/naar/chromium npx lighthouse http://127.0.0.1:4322/ --chrome-flags='--headless --no-sandbox' --output=json --output-path=docs/lighthouse-mobile.json
```

De browsercontrole gebruikt uitsluitend bij de conceptgalerij de developmentserver. Productiepagina’s en screenshots komen van de productiepreview. De formuliercontrole onderschept uitsluitend een fictief testendpoint en verzendt niets naar Elshof.
