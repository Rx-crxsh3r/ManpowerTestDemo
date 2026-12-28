# CEPCO Manpower Dashboard (Web)

Frontend for the CEPCO Operational Excellence manpower dashboard, replacing
the Power BI report. Data, sign-in and user management come from the
**manpowerserver** API (Node/Express + PostgreSQL) in
`../backend manpower`.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Charts are plain HTML and SVG in `src/components/charts/`
- Colours, buttons and popups are defined in `src/index.css`

## Running locally

1. Start the API first (see `../backend manpower/README.md`). It listens on
   http://localhost:4000.
2. Then:

```bash
npm install
npm run dev
```

Open the printed URL (typically http://localhost:5173) and sign in with a
work email, e.g. `amr.h@cepco-sa.com` (admin), password `abcd1234`.

The Vite dev server proxies `/api` to `http://localhost:4000`. Set
`API_URL` to point it elsewhere. In production, serve the built `dist/`
and the API from the same domain, with `/api` routed to the API.

Optional: set `VITE_IT_SUPPORT_CONTACT` (e.g. an email or extension) to
change who users are told to contact when an upload fails. It defaults to
"IT Support".

## Features

- **Sign-in** with work email and password. Sessions use an httpOnly cookie
  (8 hours).
- **Dashboard**: KPIs, charts and filters. Admins see all departments;
  everyone else sees only their own. Select a chart item to filter the page,
  or a KPI to open its list or breakdown.
- **Upload** (UPLOAD and ADMIN users): download the template,
  fill it in and upload it. The server validates the whole file. Success
  shows the number of records processed. If any line is invalid, the whole
  file is rejected and each bad line is listed with its reason, along with a
  pointer to IT Support.
- **Profile** (top right): user icon with the department name under it;
  the menu shows name, email and access, plus a short guide and Sign out.
- **Settings** (ADMIN only; inside the profile menu on phones):
  - Users: Department, Name, Email ID, Access (Admin / Upload / View only).
    Add, edit, delete, or reset a password to the default.
  - Upload logs: every upload attempt, who made it and when, with the
    original file available for download.
  - Activity log: sign-ins, uploads and user changes.

Known issues and later fixes are in
[`project-notes/FIXES.md`](project-notes/FIXES.md). Project decisions and open questions are recorded in
[`project-notes/DECISIONS.md`](project-notes/DECISIONS.md).
