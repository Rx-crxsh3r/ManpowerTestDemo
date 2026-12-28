# Fixes for later

Found during the redesign on 27 Dec 2026. Nothing here has been changed yet.
"Tested" means the problem was reproduced; the rest comes from reading the code.

## Do first

1. **Salary spreadsheet is on a public GitHub repository.** `notes/Manpower - Dashboard V4.xlsx`
   was committed (`cc6c5a1`, `33dd0cb`) and pushed. It has names, mobile
   numbers and salaries, and anyone can open it (checked 27 Dec 2026).
   Make the repository private straight away. `DECISIONS.md` (E) says it must not be committed.
   Deleting it now is not enough, because it stays in the git history. Remove
   it from the history, then add `notes/` to `.gitignore`.
2. **Uploading the same data twice doubles every number.** Uploads only add
   rows, and duplicate Employee # values are not checked. Decide: replace the
   department's data, or update by Employee #.
3. **Everyone has the same password.** All accounts use `abcd1234`, it is
   written in the public README next to a real admin email, and users cannot change it. Fix before real users
   sign in.

## Backend

### Security

4. **Office-wide sign-in lockout.** `routes/auth.ts` allows 20 sign-ins per
   15 minutes per IP address and counts successful ones. People in one office
   usually share an IP. Add `skipSuccessfulRequests: true`, and set
   `trust proxy` if the API runs behind a proxy.
5. **Old sessions keep working.** Signing out or resetting a password does not
   cancel a session already in use elsewhere (up to 8 hours). Store a session
   version per user and check it.
6. **More personal data is sent than needed.** `GET /api/employees` sends
   mobile numbers, emails, allowances and each salary to every user, including
   View only. Send only what the page uses, and decide who may see salaries.
7. **Salaries can be worked out.** Filtering down to one person shows that
   person's salary as the average. Hide salary figures for small groups if
   this matters.

### Bugs

8. **Decimals can be lost on upload (tested).** `parseSheet.ts` reads numbers
   as Excel displays them (`raw: false`). 5000.75 shown as "5,001" is saved as
   5001, and a long Employee # can become "1.23457E+11".
9. **Bad requests return 500 (tested).** `/api/users/abc` and broken JSON
   should return 400. Validate ids, and use `err.status` in the `app.ts` error
   handler.
10. **A lost database connection can stop the API.** `db/pool.ts` has no
    `pool.on("error", ...)` handler.
11. **Spelling creates separate groups.** Location and Nationality accept any
    text, so "Jeddah" and "jeddah" count as two locations. Use a fixed list or
    tidy the text. The sample data also uses "Hindi" (a language) where
    "Indian" is probably meant.

### Improvements

12. Return the last upload date, so the dashboard can say how recent the data
    is.
13. Logs stop at the latest 500 entries. Add pages or a date filter.
14. Add a way to undo a bad upload, and a department editor in Settings.
15. `USER_UPDATED` log entries do not record the old values.
16. Uploaded files are stored in the database and never removed. Decide how
    long to keep them.
17. There are no automated tests. Start with `validation.ts` and access rules.

## Frontend

18. **IT Support contact.** Set `VITE_IT_SUPPORT_CONTACT` to a real email or
    extension.
19. **Sign-in photo.** `public/site.jpg` comes from cepco-sa.com and shows
    equipment brand names. Confirm it is approved, or replace the file.
20. **Logo.** `public/cepco-logo.svg` also comes from cepco-sa.com. The old
    `public/cepco-logo.jpg` and `assets/Cepco.jpg` are no longer used.
21. **All employees load at once.** Fine for hundreds. For many thousands,
    move the counts and the employee list to the API.
22. **English only.** Arabic would need translated text and a right-to-left
    layout.
23. There are no automated tests in the project.

## Documents

24. `DECISIONS.md` items 11 and B are out of date: the department names and
    rows in the current sample file have been corrected.
