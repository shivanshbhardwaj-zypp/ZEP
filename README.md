# ZEP — Fleetpreneur landing page

Static Next.js site. The form posts to a Google Sheet through Apps Script; no backend.

## Connect the Sheet
1. Open the applications Google Sheet and copy its ID from the URL into `SHEET_ID` in `Code.gs` → Extensions → Apps Script → paste `apps-script/Code.gs` → Save.
2. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**. Copy the `/exec` URL.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SHEET_URL=<that URL>`.
4. `npm install && npm run build` → upload the `out/` folder to any static host.

Rows land in an `Applications` tab. Add `?utm_source=reel2` to links in each reel to see which one brings applicants (the `source` column).
If you edit Code.gs later: Deploy → Manage deployments → edit → New version (the URL stays the same).
