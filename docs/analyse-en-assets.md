# Analyse en assetherkomst

Analyse uitgevoerd op 18 december 2026. De repository was leeg; er waren geen AGENTS.md-bestanden, dependencies, lockfiles of bestaande conventies. De oude site is via curl opgehaald, omdat de webtool deze niet kon openen. Er is uitsluitend gelezen en gedownload.

Onderzochte pagina’s:

- https://elshofinstallatieservice.nl/
- https://elshofinstallatieservice.nl/our-services/
- https://elshofinstallatieservice.nl/our-story/
- https://elshofinstallatieservice.nl/contact-us/
- Openbare WordPress-media-API, alleen voor inventarisatie.

De oude site gebruikt WordPress, Elementor, Poppins, een donker logo met witte letters en een druppel/vlam/blad in blauw, oranje/rood en groen. De huidige implementatie gebruikt het originele transparante PNG-logo, een donkerblauwe header, blauw als primaire ondersteuningskleur en een donkerrode CTA met voldoende contrast. De merkkleuren zijn visueel afgeleid, niet als officieel brandmanual voorgesteld. De kleine logoletters zijn onderdeel van de bestaande rasterafbeelding; een vectorbron is wenselijk.

Bevestigd op de oude contactpagina: 06 8243 2111, info@elshofinstallatieservice.nl, Den Haas 7, 5555 AD Valkenswaard, geen bezoekadres, ma–vr 08:00–17:00. De dienstafbeelding bevestigt cv-ketels, warmtepompen, airco (Mitsubishi), montage en verduurzaming. Geen certificeringen, garanties, recensies, prijzen of projectaantallen overgenomen. Facebook wordt genoemd als `elshofinstallatieservice`, maar zonder verifieerbare profiel-URL; daarom is geen onbevestigde sociale link gepubliceerd.

## Lokaal opgeslagen materiaal

Alle onderstaande bronnen hebben de basis `https://elshofinstallatieservice.nl/wp-content/uploads/`:

| Lokaal                                  | Bron                                                      | Gebruik                                                          |
| --------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------- |
| `public/logo.png`                       | `2023/08/Untitled-2-1-e1692903512979.png`                 | Origineel logo, hoogst aangetroffen 312×152-variant              |
| `src/assets/images/hero.jpg`            | `2026/01/a.jpg`                                           | Verwarmingsinstallatie uit oude hero; geen projectdetails bekend |
| `src/assets/images/installation.jpg`    | `2026/01/b.jpg`                                           | Monteur aan het werk, reeds gepubliceerd bedrijfsbeeld           |
| `src/assets/images/heat-pump.jpg`       | `2023/08/close-up-heat-pump-outside-home-scaled.jpg`      | Bestaande illustratieve foto; nooit als eigen project opgevoerd  |
| `src/assets/images/airconditioning.jpg` | `2023/08/air-conditioning-decoration-interior-scaled.jpg` | Bestaande illustratieve foto; nooit als eigen project opgevoerd  |
| `src/content/projects/voorbeeld/*.jpg`  | Kopieën van `a.jpg` en `b.jpg`                            | Alleen lokale draftpreview                                       |
| `public/social.jpg`                     | Afgeleid van `a.jpg`                                      | Sociale preview                                                  |
| `public/*icon*.png`                     | Afgeleid van origineel logo                               | Browser- en appiconen                                            |

Bestaand bedrijfsbeeld is voor deze herbouw overgenomen op instructie van de opdrachtgever. Originele licentiecontracten van de twee illustratieve beelden konden niet worden vastgesteld. Laat de eigenaar het hergebruiksrecht bevestigen of vervang deze vóór livegang door eigen foto’s of aantoonbaar gelicentieerd materiaal. Ook toestemming voor herkenbare personen in bestaand bedrijfsbeeld laten bevestigen. Lokale JPEG’s zijn zonder EXIF/GPS opgeslagen; Astro maakt responsive WebP/AVIF-uitvoer. De draftkopieën worden alleen voor lokale preview gebruikt; upload ook daar uitsluitend metadata-vrij materiaal.

Er zijn geen bevestigde complete projectcases. Daarom zijn er geen verzonnen detailpagina’s, locaties, opleverdata of technische resultaten gepubliceerd. De productiesite toont een nette portfolio-intro met bestaand bedrijfsbeeld. De contentcollectie genereert echte detailpagina’s zodra een gecontroleerde case beschikbaar is. Er is geen onbevestigd bedrijfsproces als vaste werkwijze gepubliceerd.
