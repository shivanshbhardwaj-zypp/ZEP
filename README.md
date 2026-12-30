# ZEP: Zypp Entrepreneur Program

The landing page and application form for **ZEP Season 01 · Fleetpreneur**.

> Gaadiyaan hum denge. Business aap chalaoge.

## What is this?

ZEP is Zypp Electric's program for creating entrepreneurs. In Season 01, a **Fleetpreneur** builds a network of up to 500 riders on Zypp electric vehicles. Zypp brings the vehicles, technology and operational support. The Fleetpreneur brings the riders and earns for each active one.

This website explains the program and collects applications. It is a static site: the build produces plain HTML, CSS and JavaScript that any web server can host.

## What's on the page

- **Hero and application form:** the offer, with the form beside it
- **How it works:** what Zypp brings and what the applicant brings
- **Fleet slider and earnings calculator:** drag from 50 to 500 riders and see the network and the approximate daily and monthly earnings
- **Terms & Conditions** at `/terms/` and **Privacy Policy** at `/privacy/`
- **Who we're looking for**, the **application journey** and **upcoming seasons**
- **FAQ**

## How the application form works

1. The applicant completes two short steps: **You** and **Your business**. Every field is required, and applicants must be 18 to 70.
2. The browser sends the application to the form endpoint, which saves it for the ZEP team to review.
3. "Application received" appears only after the endpoint confirms the save. Phones then go to the Zypp Fleet app on Google Play or the App Store; computers see both links.

If sending fails, the form tries three times, then keeps the answers on the applicant's device. It sends them when the connection returns or the page is opened again. Each application has its own ID, so a retry does not create a duplicate.

**Tracking campaigns:** add `?utm_source=reel1` to a link, and each application from it is saved with that source. Links without it are saved as `direct`.

## Built with

- [Next.js 15](https://nextjs.org) (static export) and [React 19](https://react.dev)
- Plain JavaScript and CSS, with no UI library

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/shivanshbhardwaj-zypp/ZEP.git
cd ZEP
npm install
```

Copy `.env.example` to `.env.local` and fill it in:

| Variable | Required | What it is |
|---|---|---|
| `NEXT_PUBLIC_SHEET_URL` | Yes | The form endpoint that receives applications. Ask the project owner for it. The build stops without it. |
| `BASE_PATH` | No | The path, if the site is not at the top of its domain. For `example.com/zep`, use `/zep`. |

Then build the site and open it locally:

```bash
npm run build
npm run preview
```

These values are built into the site, so rebuild after changing them.

| Command | What it does |
|---|---|
| `npm run build` | Creates the production site in `out/` |
| `npm run preview` | Serves `out/` on your computer |
| `npm run dev` | Live-reloading version, for local development only |
| `npm test` | Tests how applications are checked and saved, and the earnings maths |

## Putting it live

### With Docker

You need Docker with the Compose plugin. Run `npm run build`, then copy `out/`, `docker-compose.yml` and `nginx.conf` to one folder on the server and run this there:

```bash
docker compose up -d
```

The site is then on port 8080. To use another port, run `ZEP_PORT=9000 docker compose up -d`.

To update the site, replace `out/` and run `docker compose up -d --force-recreate`.

### Without Docker

Upload **everything inside `out/`**, including the `_next` folder, to your web server. On Nginx, start from the settings in `nginx.conf`.

### Either way

- Use HTTPS, because the form collects personal details. The container serves plain HTTP, so point your HTTPS proxy or load balancer at its port.
- Submit one test application on the live site and check that it arrives.
- Upload the built files only. Never run `npm run dev` on a public server.

## Where to change things

| To change | Edit |
|---|---|
| Page text, FAQ and sections | `app/page.jsx` |
| Colours, spacing and animation | `app/globals.css` |
| Page title and fonts | `app/layout.jsx` |
| Form questions, or the season name on the form | `components/ApplyForm.jsx` |
| Fleet slider levels | `components/FleetGrid.jsx` |
| App store links | `STORES` in `components/ApplyForm.jsx` |
| Earnings rates | `lib/earnings.js` |
| Terms & Conditions, Privacy Policy | `app/terms/page.jsx`, `app/privacy/page.jsx` |
| Header | `components/Nav.jsx` |

Form questions are also checked by the endpoint, so update both together when adding, renaming or removing one.
