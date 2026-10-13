# OryzaFlow – Mobile UI/UX (sample design + developer guide)

One Next.js site that shows the **sample UI/UX design** for the three OryzaFlow mobile apps.
Use it instead of slides to explain the apps, and as the developer guide to build them.

| App | Users | Colour | Screens |
| --- | --- | --- | --- |
| Dealer | Sending dealers (muthalies) | `#0e9a6b` green | 21 |
| Driver | Lorry owners & drivers | `#2a78d6` blue | 18 |
| Mill Worker | Gate, weighbridge, admin officers | `#e2552f` orange | 15 |

## Pages
- `/`: what this is, the three apps, one booking across all apps, how to use the site
- `/dealer`, `/driver`, `/worker`: app overview, flow and every screen grouped by stage
- `/<app>/<screen>`: clickable phone mock-up + developer notes (UI, data, actions, API, edge cases)
- `/design-system`: colours, status colours, type, components, rules
- `/developer-guide`: Flutter structure (3 flavours), API summary, status values, conventions, offline, build order

## Run
Needs Node.js 20.9+.
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Edit
- Screen notes and app info: `lib/apps.ts`
- Screen designs: `components/screens/dealer.tsx`, `driver.tsx`, `worker.tsx` (shared: `common.tsx`)
- Phone UI building blocks: `components/kit.tsx` · icons: `components/micons.tsx`
- Styles: `app/globals.css` (site tokens at top, phone kit `m-*` classes below)

To add a screen: add a note in `lib/apps.ts` and a component with the same id in the app's screens file.

## Deploy (Cloudflare)
`wrangler.jsonc` included. Connect the GitHub repo in Cloudflare Workers with
**Build command** `npm run build` and **Deploy command** `npx wrangler deploy`.
