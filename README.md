# OryzaFlow – Mobile UI/UX (sample design + developer guide)

One Next.js site that shows the **sample UI/UX design** for the three OryzaFlow mobile apps.
Use it instead of slides to explain the apps, and as the developer guide to build them.

| App | Users | Colour | Screens |
| --- | --- | --- | --- |
| Farmer | Paddy farmers: lands, crops, spray records, sell at own price | `#ffed29` bright yellow (dark text on it) | 21 |
| Retailer | Paddy retailers who collect from farmers and supply mills | `#0e9a6b` green | 27 |
| Driver | Retailers' lorry drivers | `#2a78d6` blue | 17 |
| Mill Worker | Gate, weighbridge and QC staff | `#e2552f` orange | 18 |

Follows the **F1 flow chart** (Phase 1: manual to system). Orders start three ways (price board with mill names hidden, mill request on a stock post, retailer offer), then: deposit → 48-h collection → lorry & driver → QR pass → gate scan → weighbridge (unload < 1 h) → quality check within 2 days → settlement → mill pays on day 3. The mill owner side is the separate mill dashboard. The **Farmer app** (planned after F1) covers farmer records — lands, crops per season, pesticide and fertilizer log — and selling paddy to retailers at the farmer's own price per kg or per ton. Old `/dealer/...` links forward to `/retailer/...`.

## Pages
- `/`: what this is, the three apps, one order across all apps, how to use the site
- `/farmer`, `/retailer`, `/driver`, `/worker`: app overview, flow and every screen grouped by stage
- `/<app>/<screen>`: clickable phone mock-up + developer notes (UI, data, actions, API, edge cases)
- `/design-system`: colours, status colours, type, components, rules
- `/developer-guide`: Flutter structure (4 flavours), F1 API summary, the 17 order statuses, conventions, offline, build order

## Run
Needs Node.js 20.9+.
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Edit
- Screen notes, app info and the shared order statuses: `lib/apps.ts`
- Screen designs: `components/screens/farmer.tsx`, `retailer.tsx`, `driver.tsx`, `worker.tsx` (shared: `common.tsx`)
- Phone UI building blocks: `components/kit.tsx` · icons: `components/micons.tsx`
- Styles: `app/globals.css` (site tokens at top, phone kit `m-*` classes below)

To add a screen: add a note in `lib/apps.ts` and a component with the same id in the app's screens file.

## Deploy (Cloudflare)
`wrangler.jsonc` included. Connect the GitHub repo in Cloudflare Workers with
**Build command** `npm run build` and **Deploy command** `npx wrangler deploy`.
