# Projectberichten uit Facebook toegevoegd

Op 18 december 2026 zijn de 45 projectdossiers en 82 JPEG-afbeeldingen uit het door de opdrachtgever aangeleverde `Elshof-projecten.zip` opgenomen in de bestaande Astro-projectcollectie. Het oorspronkelijke zipbestand is ongewijzigd gebleven.

- Alle dossiers staan onder `/projecten/` en hebben een eigen detailpagina en fotogalerij.
- Drie projecten zijn uitgelicht op de homepage; diensten tonen maximaal zes relevante projecten met een link naar het volledige overzicht.
- Cv- en verwarmingswerk heeft een eigen projectfilter. Deze projecten verwijzen naar de bestaande dienst service en onderhoud. Dit voegt geen onbevestigde nieuwe dienst toe.
- `publishedDate` betekent publicatiedatum van het bronbericht, zichtbaar als “Gedeeld op”. Deze datums worden niet gebruikt als `completionDate`.
- `sourceUrl` verwijst op iedere detailpagina naar het oorspronkelijke Facebookbericht. Er worden geen Facebook-scripts of embeds geladen.
- Plaatsnamen komen uit het aangeleverde dossier. Niet vermelde locaties blijven leeg. Er zijn geen klantnamen of exacte adressen toegevoegd.
- Teksten zijn korte feitelijke samenvattingen. Ontbrekende opdrachtgegevens blijven benoemd; aangekondigd vervolgwerk wordt niet als uitgevoerd gepresenteerd. Historische responstijden worden niet als huidige servicebelofte gepubliceerd. Certificeringen en technische prestatieclaims uit oude posts zijn niet toegevoegd aan de algemene site.
- Galerijbijschriften komen uit de aangeleverde beeldbeschrijvingen. Bekende voor/na-volgorde blijft behouden. Portretbeelden worden in het overzicht volledig getoond in plaats van bijgesneden.
- De JPEG’s zijn opnieuw opgeslagen zonder EXIF/GPS. Astro verzorgt responsive WebP-optimalisatie. De bronnen zijn screenshots op Facebook-schermresolutie; de website kan daar geen extra detail uit halen.

Het bestand `facebook-import.json` inventariseert alle bronlinks, categorieën en fotoaantallen. De oude documentatie over het ontbreken van projectcases beschrijft de initiële oplevering en is door deze import achterhaald. De eerdere Lighthouse-meting is geen nieuwe meting van het uitgebreide portfolio.

Een nieuw dossier kan zoals voorheen worden toegevoegd met `index.md` en lokale foto’s. Extra optionele velden: `publishedDate`, `sourceUrl` en `relatedServices` (koppeling aan een extra bestaande dienst). De categorie `verwarming` wordt naast de drie oorspronkelijke categorieën ondersteund. Gebruik `completionDate` uitsluitend bij een bekende opleverdatum.

## Controle van deze wijziging

- Productiebuild geslaagd: 55 pagina’s; Astro/TypeScript: 0 fouten, waarschuwingen of hints.
- Alle bestaande tests geslaagd, inclusief controle van links, afbeeldingsbestanden, unieke metadata en sitemap voor de 45 nieuwe routes.
- Browsercontrole van homepage, overzicht, een detailpagina met vier foto’s en de dienst service en onderhoud op 320, 375, 390, 768, 1024, 1440 en 1920 px: geen overflow, ontbrekende bronafbeeldingen of runtimefouten.
- Overzicht bevat alle 45 projecten; cv-filter toont 28 projecten en reset toont opnieuw 45. Galerij, toetsenbordnavigatie, Escape en focusherstel geslaagd. Publicatiedatum wordt correct als “Gedeeld op” weergegeven.
- axe op het overzicht en de gecontroleerde detailpagina op mobiel: 0 overtredingen.
- Nieuwe screenshots: `docs/screenshots/facebook-*.png`. Browserresultaten: `facebook-browser-results.json`.
- Lokale preview is herstart en blijft beschikbaar op http://127.0.0.1:4322/projecten/. Er is niets extern gepubliceerd.
