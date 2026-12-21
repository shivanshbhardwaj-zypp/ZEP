# ZEP — Fleetpreneur landing page

Static Next.js site. The form posts to a Google Sheet through Apps Script; no backend.

## Connect the Sheet
1. Open the applications Google Sheet and copy its ID from the URL into `SHEET_ID` in `Code.gs` → Extensions → Apps Script → paste `apps-script/Code.gs` → Save.
2. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**. Copy the `/exec` URL.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SHEET_URL=<that URL>`.
4. `npm install && npm run build` → upload the `out/` folder to any static host.

Rows land in an `Applications` tab. Add `?utm_source=reel2` to links in each reel to see which one brings applicants (the `source` column).
If you edit Code.gs later: Deploy → Manage deployments → edit → New version (the URL stays the same).

## If a save fails
The form shows "Application received" only after the script confirms the row is in the Sheet. Otherwise it retries three times, keeps the answers on the applicant's device, and sends them when they are back online or reopen the page. Rows whose `source` starts with `SPAM?` were probably sent by a bot. `npm test` checks the script.

## Server headers (Nginx)
```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "frame-ancestors 'self'" always;
```
