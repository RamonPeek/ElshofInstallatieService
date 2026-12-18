# Elshof Installatie Service

Volledig statische Nederlandstalige website met Astro 7, strict TypeScript, native CSS en gevalideerde contentcollecties. Productiedomein: https://elshofinstallatieservice.nl. Er is niets gepubliceerd of aan de bestaande website gewijzigd.

## Installatie en ontwikkeling

Node.js **22.23.4 of hoger** (getest met 22.24.0) en npm zijn nodig.

```sh
npm ci
npm run dev
npm run check
npm test
npm run build
npm run preview
```

De ontwikkelserver vermeldt de lokale URL (standaard http://127.0.0.1:4321). Met `ASTRO_TELEMETRY_DISABLED=1` kan Astro-telemetrie worden uitgeschakeld. `npm run check` controleert Astro en strict TypeScript. Er was geen bestaande lintconfiguratie; Prettier is beschikbaar via `npx prettier --write .`. Buildresultaat: `dist/`.

## Structuur

- `src/config/site.ts`: bedrijfsgegevens en hoofdnavigatie.
- `src/config/service-images.ts`: beeldmateriaal per dienst.
- `src/content.config.ts`: Zod-schema’s voor diensten en projecten.
- `src/content/services/`: unieke dienstteksten en FAQ’s.
- `src/content/projects/<slug>/`: projecttekst en foto’s bij elkaar.
- `src/components/`: diensten, projectgrid, lightbox, FAQ en contactformulier.
- `src/layouts/`: gedeelde paginaopbouw, centrale SEO en projectlayout.
- `src/pages/`: statische routes en gegenereerde detailpagina’s.
- `src/styles/global.css`: design tokens, stijlen en media queries.
- `src/utils/contact.ts`: gedeeld validatiecontract voor browser en backend.
- `public/`: logo, iconen, sociale preview en hostingregels.
- `docs/`: analyse, herkomst, formulierintegratie, livegang en QA.

## Een project met meerdere foto’s toevoegen

Kopieer `src/content/projects/voorbeeld/` naar een beschrijvende projectmap, bijvoorbeeld `airco-woonkamer/`. Plaats eigen foto’s in deze map en pas `index.md` aan:

```yaml
---
title: Een gecontroleerde projecttitel
description: Een korte beschrijving van het daadwerkelijk uitgevoerde werk.
category: airconditioning
# location: Alleen een bevestigde plaatsnaam
# completionDate: 2026-12-01
cover: ./cover.jpg
coverAlt: Concrete beschrijving van het beeld
gallery:
  - image: ./cover.jpg
    alt: Beschrijving van de eerste foto
    caption: Optioneel bijschrift
  - image: ./detail.jpg
    alt: Beschrijving van de tweede foto
featured: true
draft: true
# seoTitle: Optionele afwijkende SEO-titel
# seoDescription: Optionele afwijkende meta description
---

## Oorspronkelijke situatie
Gecontroleerde informatie.

## Gekozen oplossing
Uitgevoerde werkzaamheden en eventueel technische specificaties.

## Eindresultaat
Gecontroleerd resultaat, zonder persoonsgegevens.
```

Categorieën: `warmtepompen`, `airconditioning`, `service-onderhoud`. Gebruik geen `/` in de mapnaam. Verwijder optionele velden en tekstonderdelen zonder inhoud. Voor/nafoto’s kunnen als galerijitems met duidelijke bijschriften worden toegevoegd. Verwijder GPS/EXIF-metadata vóór het toevoegen en controleer herkenbare personen en adressen. Astro genereert geoptimaliseerde afbeeldingen zonder originele metadata.

Laat `draft: true` staan totdat inhoud, rechten en privacy zijn goedgekeurd. Daarna wordt het project met `draft: false` automatisch gepubliceerd op `/projecten/<mapnaam>/`, het overzicht en de bijbehorende dienst. Met `featured: true` verschijnt het ook op de homepage (maximaal drie). Filters worden pas zichtbaar vanaf vier projecten. Alle projectlinks blijven zonder JavaScript bereikbaar.

Het bestaande voorbeeld is een **redactiesjabloon**, geen echte case. Bekijk de galerij uitsluitend via de ontwikkelserver op `/preview/galerij/`. Deze route krijgt noindex en wordt niet in de productiebuild gegenereerd. Het voorbeeld staat nooit op productieoverzichten.

## Diensten, contact en huisstijl aanpassen

Diensten staan in `src/content/services/*.md`. De bestandsnaam bepaalt de URL. Pas titel, introductie, beschrijving, FAQ en Markdown aan. Een nieuwe dienst vraagt ook aanpassing van de categorie-enum, dienstafbeeldingen en formulierkeuzes. Bedrijfsgegevens staan centraal in `src/config/site.ts`; controleer bij wijziging ook teksten in de privacyverklaring en het formulier. Kleuren, lettertype, spacing en container staan als CSS-tokens/stijlen in `src/styles/global.css`. Systeemfonts voorkomen externe fontverzoeken.

## Contactformulier

Standaard werkt het formulier als expliciete **e-mailvoorbereiding**. Het opent het eigen e-mailprogramma; de bezoeker moet de e-mail zelf versturen. Er is geen serveropslag en geen verzendsimulatie. Telefoon en directe e-mail blijven bruikbaar zonder JavaScript.

Voor echte online verzending: kopieer `.env.example` naar `.env`, configureer `PUBLIC_CONTACT_ENDPOINT` en bouw opnieuw. Volg [docs/formulier.md](docs/formulier.md) voor de serverinterface, validatie, spambeveiliging, rate limiting, foutafhandeling en privacy. Het endpoint is openbaar; plaats er nooit een API-secret in. SMTP/API-credentials horen uitsluitend op de afzonderlijke server.

## Deployment en SEO-migratie

Upload `dist/` naar een statische HTTPS-host. Configureer de echte 404-response met `404.html`; gebruik geen SPA-fallback. De projectroutes bestaan pas nadat echte projecten zijn gepubliceerd. Zet lange immutable caching op `/_astro/*` en korte/herbevestigde caching op HTML. `public/_headers` en `_redirects` zijn geschikt voor hosts die deze bestanden ondersteunen. HSTS pas na controle van HTTPS en eventuele subdomeinen instellen.

Oude URL’s: `/our-services/` → `/diensten/`, `/our-story/` → `/over-ons/`, `/contact-us/` → `/contact/`. Richt **HTTP 301** in op hostingniveau en behoud mail/domeinconfiguratie. Regels voor andere hosting staan in [docs/redirects.md](docs/redirects.md). Forceer één canonieke host zonder `www`, HTTPS en consistente trailing slashes op de host. Controleer redirects met `curl -I` na deployment.

Sitemap: `/sitemap-index.xml`, robots: `/robots.txt`. Centrale canonical-, Open Graph-, Twitter- en JSON-LD-metadata staan in `BaseLayout.astro`. Geen fictieve reviews of klantgegevens. Preview en 404 krijgen noindex. Scherm een eventuele openbare stagingomgeving bij de hosting af; de productieconfiguratie is indexeerbaar.

## Voor livegang en controleverslag

Lees [docs/livegang.md](docs/livegang.md), [docs/analyse-en-assets.md](docs/analyse-en-assets.md) en [docs/kwaliteitscontrole.md](docs/kwaliteitscontrole.md). Publicatie vereist afzonderlijke toestemming. Screenshots en browserresultaten staan in `docs/`.

De npm-override voor `css-what` houdt de indirecte SVG-optimalisatieparser op de beveiligde 8.1+-reeks. Controleer deze override bij een Astro/SVGO-update en verwijder hem zodra upstream dezelfde veilige reeks gebruikt. De site verwerkt geen SVG-uploads van bezoekers.

## Aangeleverde Facebook-projecten

De 45 dossiers en 82 foto’s uit `Elshof-projecten.zip` zijn toegevoegd aan de projectcollectie. Bekijk [docs/facebook-projecten.md](docs/facebook-projecten.md) voor de bronverantwoording en de optionele velden `publishedDate`, `sourceUrl` en `relatedServices`. Projectcategorie `verwarming` is toegevoegd voor cv- en verwarmingswerk. De publicatiedatum van een Facebookbericht is geen opleverdatum.

De publieke showcase is vervolgens geredigeerd naar **14 installatie- en vervangingsprojecten**. De overige 31 geïmporteerde dossiers zijn als concept behouden. Zie [docs/projectselectie.md](docs/projectselectie.md) voor de selectie en afwegingen. Het overzicht en de uitgelichte projecten staan van nieuw naar oud; de datum op de kaart vermeldt expliciet of het om een publicatie- of opleverdatum gaat.

## GitHub Pages

Er is een automatische workflow voor `main` toegevoegd. De Pages-build gebruikt `/ElshofInstallatieService/` en is voorlopig niet indexeerbaar. Zie [docs/github-pages.md](docs/github-pages.md) voor de eenmalige Pages-instelling, de workflow en een latere overstap naar het bedrijfsdomein. De bestaande livewebsite en DNS blijven ongewijzigd.
