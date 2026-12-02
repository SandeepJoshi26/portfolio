# Test Report

Environment: Linux VM, Python 3.12.3, Node.js v24.22.1, npm 10.9.4.
Date: 2026-12-02. All tests below were actually run in this environment;
nothing is claimed from an untested step.

## Backend

Setup: `python3 -m venv venv && pip install -r requirements.txt`
(installed Django 5.0.14, DRF, django-cors-headers, Simple JWT, python-dotenv).

| Check | Command / method | Result |
|---|---|---|
| System checks | `python manage.py check` | ✅ No issues (0 silenced) |
| Migrations | `makemigrations` + `migrate` | ✅ All applied (portfolio 0001+0002, projects, experience, contact, auth/admin) |
| Seed data | `python manage.py seed_data` | ✅ Profile 1, Skills 19, Projects 4, Education 1, Experience 1 (sample), Certification 1 (sample) |
| Django tests | `python manage.py test` | ✅ **8 tests, OK** (portfolio, projects, experience, contact) |

### Live endpoint checks (runserver on 127.0.0.1:8000, curl)

| Endpoint | Result |
|---|---|
| GET `/api/profile/` | 200, 1 profile (Sandeep Joshi) |
| GET `/api/skills/` | 200, 19 skills |
| GET `/api/projects/` | 200, 4 projects |
| GET `/api/projects/1/` | 200 |
| GET `/api/projects/?search=plate` | 200 |
| GET `/api/projects/?category=web` | 200 |
| GET `/api/experience/` | 200 |
| GET `/api/education/` | 200 |
| GET `/api/certifications/` | 200 |
| POST `/api/contact/` (valid) | **201** — `{"detail": "Message received…", "id": 1}` |
| POST `/api/contact/` (invalid: short name, bad email, short message) | **400** with per-field errors |
| POST `/api/contact/` (spam: "buy now free money" + 3 links) | **400** — "Too many links in the message." |
| GET `/api/contact/` (anonymous) | **401** |
| POST `/api/skills/` (anonymous) | **401** |
| POST `/api/auth/token/` (superuser) | 200, access token issued (228 chars) |
| POST `/api/skills/` (with JWT) | **201** (skill "SQL" created; skills count 19 → 20) |
| GET `/api/contact/` (with JWT, admin) | **200** |

Note: the JWT-created "SQL" skill and the test contact message were written
to the local dev database only. The ZIP ships **no** `db.sqlite3` — a fresh
database is created by `migrate` + `seed_data`, so those test rows do not
ship.

## Frontend

| Check | Result |
|---|---|
| `npm install` | ✅ Completed |
| `npm run build` (Vite production build) | ✅ **Built in 2.93s** — `dist/index.html`, CSS 5.01 kB, JS 389.74 kB (gzip 131.17 kB), 482 modules transformed, no errors |
| Routing | ✅ Routes defined in `src/App.jsx` for /, /about, /skills, /projects, /projects/:id, /experience, /education, /certifications, /contact, * (404). Build output includes all pages. |
| API integration | ✅ Central Axios client in `src/services/api.js`; Redux thunks fetch from the API and fall back to `src/config/portfolio.js` if the backend is down. Verified indirectly: backend endpoints above return the same data the frontend expects (paginated `results` arrays, unwrapped in `api.js`). |

## Not tested

- **Live browser rendering / clicking through pages** — no live-browser
  session was used in this build environment; the production build
  succeeding and the API contract matching are the evidence for the
  frontend. Open http://localhost:5173/ after `npm run dev` and click
  through Home → Projects → Contact to verify visually.
- **Responsive layout on a real phone** — CSS media queries are present
  (mobile nav below 720px) but were not rendered on a device.
- **Screenshots** — none captured; see README "Screenshots" section.
- **Deployment to any host** — not attempted; the project is local-only
  by design, and no deployment is claimed.
