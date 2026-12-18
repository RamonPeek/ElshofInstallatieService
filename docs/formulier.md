# Formulierintegratie

## Huidige werking

Zonder `PUBLIC_CONTACT_ENDPOINT` valideert de browser de invoer en opent een `mailto:` met een leesbare aanvraag. De status vermeldt expliciet dat de bezoeker nog zelf moet verzenden. Er is geen opslag, tracking, fictieve verzending of verborgen formulierdienst. Native required/type/minlength-validatie werkt naast het gedeelde TypeScript-schema. De dienstquery accepteert uitsluitend vier toegestane waarden.

## Interface voor een afzonderlijk HTTPS-endpoint

Configureer de URL via `PUBLIC_CONTACT_ENDPOINT` tijdens het bouwen. Alleen `https://` wordt ingeschakeld. De statische host heeft zelf geen serverruntime; het endpoint moet afzonderlijk worden ingericht. Het formulier stuurt JSON met `name`, `email`, `phone`, `city`, `service`, `message` en `website` (honeypot).

Gebruik `validateContact` uit `src/utils/contact.ts` óók op de server. Accepteer geen clientvalidatie als bewijs. De validator begrenst lengtes, e-mail, optionele telefoon, categorie en honeypot. De server moet daarnaast:

1. Alleen POST/OPTIONS ondersteunen, JSON en maximale bodygrootte (bijvoorbeeld 16 KB) afdwingen.
2. Origin exact controleren op `https://elshofinstallatieservice.nl`; uitsluitend deze CORS-origin toestaan. Geen credentials/cookies nodig.
3. Per IP een begrensd, kortlevend rate limit bijhouden (bijvoorbeeld 5 aanvragen per 15 minuten) via de hostingprovider of duurzame serveropslag. Geef HTTP 429 met Retry-After terug.
4. Honeypot en gedeelde validatie uitvoeren, zonder spam als succes voor te stellen.
5. Mail via een vertrouwde provider afleveren, met vast eigen From-adres en gevalideerd Reply-To. Gebruik geen ongefilterde gebruikersinhoud in headers of HTML. Gebruik bij voorkeur plain text.
6. Secrets uitsluitend in de serveromgeving bewaren. Log geen berichtinhoud of volledige contactgegevens. Verwijder tijdelijke aanvraagdata na verwerking volgens de vastgestelde bewaartermijn.
7. Pas na succesvolle acceptatie door de mailprovider `200 {"ok":true}` retourneren. Bij validatiefout `422 {"ok":false}`, bij storing `502/503 {"ok":false}`. Geen stacktraces of secrets terugsturen.
8. Privacyverklaring aanvullen met provider, rechtsgrond, bewaartermijn en verwerkersafspraken.

Het clientformulier geeft alleen succes bij een 2xx-response met expliciet `ok: true`. Bij timeout (15 s), netwerkfout of andere response blijft de invoer bewaard en verschijnt een foutmelding met alternatieve contactgegevens. Het formulier blokkeert dubbelklikken tijdens verzending.

## Acceptatie vóór inschakelen

Test afleveren naar de echte mailbox, foutieve invoer rechtstreeks tegen de server, honeypot, rate limit, onjuiste origins, timeout, providerfout en uitval. Controleer dat de UI nooit succes meldt bij afwijzing. Browserinteracties met een gemockt endpoint bewijzen alleen de clientafhandeling; zij bewijzen geen mailaflevering.
