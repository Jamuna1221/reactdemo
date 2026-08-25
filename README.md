# SAP Practice Skeleton — Day 3

Tested, working starter: Express backend (in-memory data) + React (Vite) frontend.
Scenario baked in as an example: **O2C credit-release cockpit**. Swap `server/data/seed.js`
and the field names in the UI/validation/AI files to switch scenarios on Day 4/5.

## Run it locally

**Terminal 1 — server:**
```
cd server
npm install
node index.js
```
Server runs on http://localhost:5000. Test it: `curl http://localhost:5000/api/health`

**Terminal 2 — client:**
```
cd client
npm install
npm run dev
```
Client runs on http://localhost:5173 (Vite default) and talks to the server automatically.

## What's already working

- `GET /api/records` — list all orders (queue screen)
- `GET /api/records/:id` — one order's detail
- `GET /api/records/:id/insight` — rule-based risk score + drivers + recommendation
- `POST /api/records/:id/action` — release/reject/escalate, with real validation
  (blocks over-limit release unless `override: true` is sent, blocks duplicate actions)
- `POST /api/reset` — resets seed data, handy before a demo run
- React: queue view (list, color-coded status) → click a row → detail view
  (order info + AI insight side by side + action buttons) → back to queue

## To adapt for a new scenario (Day 4 / Day 5)

1. Rewrite `server/data/seed.js` with the new scenario's fields and 2-3 records
   with deliberate edge cases baked in.
2. Update `server/ai.js` `ruleBasedInsight()` — change which fields drive the risk/priority
   score and the wording of the recommendation.
3. Update `server/validation.js` calls in `index.js` if the business rule differs
   (e.g. tolerance check instead of credit limit).
4. Update field names shown in `client/src/DetailView.jsx` and `QueueView.jsx`
   to match the new record shape.
5. Everything else — routing, loading/error states, styling — stays as is.

## Optional: wiring in a real LLM later

`server/ai.js` has a `llmInsight()` stub and an `USE_LLM` env var toggle.
Only enable it if you have working API access — it always falls back to the
rule-based path silently on any failure, so it's safe to leave off entirely.

## Deploy

- Server: Render/Railway (or a Vercel serverless function if you prefer one host).
- Client: Vercel/Netlify, with `VITE_API_BASE` set to your deployed server's URL.
- Redeploy after every working increment — always keep a live demoable version.
