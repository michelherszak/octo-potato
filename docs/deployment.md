# Ausrollen auf Cloudflare

Der Worker heißt in Produktion **`octo-potato`** und bedient `techthese.de`.
Es gibt **keine** CI-Pipeline: ein Push nach `main` rollt nichts aus. Das Ausrollen
geschieht von Hand.

## Warum die generierte Config nicht direkt passt

`npm run build` schreibt `dist/server/wrangler.json`. Diese Datei stammt aus dem
Framework-Plugin und enthält zwei Werte, die nicht zur Produktion gehören:

- `name: "techthese"` – der echte Worker heißt `octo-potato`. Ohne Korrektur
  entsteht ein zweiter, leerer Worker ohne Domain.
- `d1_databases[0].database_id: "00000000-0000-4000-8000-000000000000"` – ein
  Platzhalter. Die echte Datenbank ist
  `site-creator-d1` = `f319ab98-5f33-4d7f-b153-55b54169ebf8`.

## Ablauf

```sh
npm run build
node -e '
const fs=require("fs"),p="dist/server/wrangler.json";
const c=JSON.parse(fs.readFileSync(p,"utf8"));
c.topLevelName=c.name="octo-potato";
c.d1_databases=[{binding:"DB",database_name:"site-creator-d1",
  database_id:"f319ab98-5f33-4d7f-b153-55b54169ebf8"}];
// Solange Analytics Engine im Account nicht freigeschaltet ist:
c.analytics_engine_datasets=[];
fs.writeFileSync(p,JSON.stringify(c));
'
npx wrangler deploy --config dist/server/wrangler.json --dry-run   # erst prüfen
npx wrangler deploy --config dist/server/wrangler.json
```

Secrets überleben jeden Deploy und wirken sofort, auch ohne neuen Code. Eine
Secret-Änderung erzeugt eine eigene Worker-Version mit `Source: Secret Change` –
die trägt aber weiterhin den **alten** Code. Wer nur auf `wrangler deployments
list` schaut, hält den Stand deshalb leicht für aktuell, obwohl der Code alt ist.

## Offener Punkt: Analytics Engine

Die serverseitige Zählung (`lib/traffic.ts`, Binding `TRAFFIC`) braucht Workers
Analytics Engine. Für den Account ist das Produkt **nicht freigeschaltet**, und
Cloudflare lehnt dann den gesamten Deploy ab:

```
You need to enable Analytics Engine. [code: 10089]
```

Das hat vom 13.11.2026 bis zum 15.11.2026 jeden Deploy verhindert – unbemerkt,
weil niemand das Ausrollen beobachtet hat. Freischalten unter
`Dashboard → Workers & Pages → Analytics Engine`. Danach `analytics_engine_datasets`
in der Config stehen lassen, statt es zu leeren; der Worker-Code verträgt beides,
weil er `if (env.TRAFFIC)` prüft.

## Nach dem Deploy prüfen

```sh
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' https://techthese.de/entdecken
curl -s https://techthese.de/robots.txt
```
