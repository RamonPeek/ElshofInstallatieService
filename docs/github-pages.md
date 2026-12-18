# GitHub Pages

Repository: https://github.com/RamonPeek/ElshofInstallatieService

Doeladres: https://ramonpeek.github.io/ElshofInstallatieService/

De workflow `.github/workflows/deploy.yml` bouwt na iedere push op `main`, voert Astro check en tests uit en publiceert uitsluitend `dist/` als Pages-artifact. Het bronarchief, conceptprojecten en lokale screenshots worden niet als website gepubliceerd. Conceptprojecten blijven wel onderdeel van de repositorybron.

## Eenmalige GitHub-instelling

Ga naar **Settings → Pages → Build and deployment → Source → GitHub Actions**. Open daarna **Actions → Deploy website to GitHub Pages → Run workflow** als de eerste automatische run al mislukte doordat Pages nog niet geactiveerd was.

Deze instelling kan niet worden aangepast via de beschikbare GitHub-app-tools. Er is geen wijziging aan DNS of het bestaande bedrijfsdomein nodig.

## Configuratie

De workflow gebruikt:

```dotenv
SITE_URL=https://ramonpeek.github.io
SITE_BASE_PATH=/ElshofInstallatieService
PUBLIC_SITE_INDEXABLE=false
```

Interne links, afbeeldingen, Markdown-links, canonicals, sociale metadata en sitemap ondersteunen dit basispad. De Pages-versie krijgt `noindex,follow`; dit voorkomt een tweede indexeerbare bedrijfswebsite. Zonder deze variabelen blijft de normale build op het eigen bedrijfsdomein en de root ingesteld. Er is bewust geen CNAME-bestand toegevoegd.

Voor een latere overstap met het eigen domein: configureer dat domein bij Pages en DNS, zet `SITE_URL` op het bedrijfsdomein, `SITE_BASE_PATH` op `/` en `PUBLIC_SITE_INDEXABLE` op `true`, en controleer HTTPS. GitHub Pages ondersteunt de aanwezige `_redirects`/`_headers`-bestanden niet; echte 301’s voor de oorspronkelijke website vragen aparte hosting/CDN-regels. Dat is niet nodig voor deze aparte GitHub-preview.

Het formulier blijft e-mailvoorbereiding gebruiken. Er zijn geen secrets nodig voor deze deployment; GitHub verstrekt de Pages-token via de workflow. Online formulierverzending vraagt nog steeds een afzonderlijk HTTPS-endpoint.

## Lokale controle

```sh
SITE_URL=https://ramonpeek.github.io SITE_BASE_PATH=/ElshofInstallatieService PUBLIC_SITE_INDEXABLE=false npm run check
SITE_URL=https://ramonpeek.github.io SITE_BASE_PATH=/ElshofInstallatieService PUBLIC_SITE_INDEXABLE=false npm run build
SITE_URL=https://ramonpeek.github.io SITE_BASE_PATH=/ElshofInstallatieService npm test
```

Node 22.24.0 is in de workflow vastgelegd. De volledige Pages-build en linktests zijn lokaal uitgevoerd. Publicatie is pas bevestigd als de GitHub Actions-deployment slaagt en de doel-URL HTTP 200 geeft.
