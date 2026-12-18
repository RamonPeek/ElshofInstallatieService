# SEO-redirects

| Aangetroffen oude URL | Nieuwe URL   | Status   |
| --------------------- | ------------ | -------- |
| `/`                   | `/`          | Behouden |
| `/our-services/`      | `/diensten/` | 301      |
| `/our-story/`         | `/over-ons/` | 301      |
| `/contact-us/`        | `/contact/`  | 301      |

Dit zijn alle inhoudelijke pagina’s die in de onderzochte hoofdnavigatie stonden. WordPress-feed-, API-, event- en beheer-URL’s zijn geen nieuwe inhoudspagina’s. De oude media-URL’s moeten op de bestaande host behouden blijven of afzonderlijk worden gemigreerd wanneer externe verwijzingen dat vereisen.

`public/_redirects` bevat permanente regels voor hosts die dit formaat ondersteunen. Astro genereert bewust geen meta-refresh-redirectpagina’s.

Voor Apache met mod_alias, vóór andere routeregels:

```apache
RedirectMatch 301 ^/our-services/?$ https://elshofinstallatieservice.nl/diensten/
RedirectMatch 301 ^/our-story/?$ https://elshofinstallatieservice.nl/over-ons/
RedirectMatch 301 ^/contact-us/?$ https://elshofinstallatieservice.nl/contact/
ErrorDocument 404 /404.html
```

Voor nginx, binnen het serverblok:

```nginx
location ~ ^/our-services/?$ { return 301 https://elshofinstallatieservice.nl/diensten/; }
location ~ ^/our-story/?$ { return 301 https://elshofinstallatieservice.nl/over-ons/; }
location ~ ^/contact-us/?$ { return 301 https://elshofinstallatieservice.nl/contact/; }
location / { try_files $uri $uri/ =404; }
error_page 404 /404.html;
```

Stel daarnaast HTTPS en één canonieke host in. Test met `curl -I` dat iedere oude URL een echte HTTP 301 naar de juiste doelpagina geeft en onbekende routes HTTP 404. Hostingheaders kunnen lokaal niet definitief worden geverifieerd.
