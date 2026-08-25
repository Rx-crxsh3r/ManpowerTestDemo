# CEPCO Manpower Dashboard (Web)

A self-contained, client-side mockup of the CEPCO manpower Power BI report,
built for a live internal pitch comparing a Power BI report to a bespoke web
dashboard.

Runs entirely in the browser: no backend, no database, no real
authentication. The working dataset and login state persist to
`sessionStorage` so a page refresh doesn't lose an in-progress demo.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Recharts (charts)
- SheetJS / `xlsx` (client-side .xlsx/.csv parsing)

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173) and sign
in with the demo credential shown on the login screen (`admin` / `demo1234`).

## Notes

- This is a pitch mockup, not a production system. Login is a hardcoded
  client-side check; there is no server, no real user management, and no
  data persistence beyond the current browser session.
- Uploading a .xlsx/.csv file on the dashboard (the "+" button) validates
  each row against the 15-column Employee Data schema, auto-corrects minor
  formatting issues (typos, casing, whitespace) in categorical fields, and
  rejects rows with genuinely missing or invalid data, with a per-line
  reason shown in the upload summary.
