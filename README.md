# Dark Modern Full-Stack Portfolio

A premium dark-themed personal portfolio for a **B.Tech Computer Science
student specialising in AI/ML** — built to show to faculty, interviewers
and recruiters.

**Frontend:** React 18 + Vite · React Router · Redux Toolkit · Axios ·
Framer Motion · React Icons
**Backend:** Django 5.0 + Django REST Framework + Simple JWT · SQLite
**No paid services.** No cloud database. No email service. Everything
runs locally on free, open-source tools.

## Features

- Home hero with name, title, intro, View Projects / Download Resume /
  Contact buttons and social links
- About, Skills (grouped, **no fake percentages**), Projects, Experience
  timeline, Education, Certifications and Contact pages + custom 404
- Projects: live search, category filters and a detail view
- Working contact form: frontend + backend validation, loading /
  success / error states, messages saved in SQLite, basic spam guard
  and rate limiting (10/hour per IP)
- REST API for Profile, Skills, Projects, Experience, Education,
  Certifications and Contact Messages; public reads, JWT-protected writes
- Django Admin to manage all content; contact messages are admin-only
- Responsive mobile navigation, dark theme throughout, smooth scrolling,
  page transitions, SEO-friendly page titles
- Central editable content file: `frontend/src/config/portfolio.js`
- The frontend falls back to that config file if the backend is not
  running, so the site still demos as a static site

## Honesty note

Sample entries are labelled **SAMPLE** on the site and flagged
`is_sample` in the database. No employer, certificate or achievement is
invented: the Experience and Certifications sections ship with clearly
marked placeholders for the owner to replace with real entries.
The two non-sample projects are real: License Plate Recognition and the
Telco Churn Predictor.

## Folder structure

```
portfolio-project/
├── frontend/                 # React + Vite
│   ├── public/               # resume.pdf, index assets
│   ├── src/
│   │   ├── components/       # Navbar, Footer, ProjectCard, SectionHeading
│   │   ├── pages/            # Home, About, Skills, Projects, ProjectDetail,
│   │   │                     # Experience, Education, Certifications, Contact, NotFound
│   │   ├── features/         # feature folders (see README inside)
│   │   ├── services/api.js   # central Axios client (only place with the API URL)
│   │   ├── store/            # Redux Toolkit store + portfolio slice
│   │   ├── assets/           # add your photo / images here
│   │   ├── config/portfolio.js  # ★ EDIT YOUR DETAILS HERE
│   │   └── styles/index.css  # dark theme (#080B14 / #7C5CFC / #22D3EE)
│   ├── package.json  vite.config.js  .env.example
├── backend/                  # Django + DRF
│   ├── config/               # settings, urls, wsgi/asgi
│   ├── portfolio/            # Profile, Skill, Education, Certification + seed command
│   ├── projects/             # Project
│   ├── experience/           # Experience
│   ├── contact/              # ContactMessage
│   ├── manage.py  requirements.txt  .env.example
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── PROJECT_SETUP.md
│   └── TEST_REPORT.md
├── README.md  .gitignore  .env.example
```

## Database design

SQLite (`backend/db.sqlite3`, created by migrations). Seven models, all
with `created_at` / `updated_at`: `Profile`, `Skill`, `Education`,
`Certification`, `Project`, `Experience`, `ContactMessage`.
Full field-level schema: [`docs/DATABASE_SCHEMA.md`](docs/DATABASE_SCHEMA.md).

## API endpoints

Base: `http://127.0.0.1:8000/api/` — full list with examples in
[`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md).

| Resource | Public GET | Write (JWT/admin) |
|---|---|---|
| `/api/profile/` | ✅ | ✅ |
| `/api/skills/` | ✅ | ✅ |
| `/api/projects/` (+ `?category=` `?search=`, `/{id}/`) | ✅ | ✅ |
| `/api/experience/` | ✅ | ✅ |
| `/api/education/` | ✅ | ✅ |
| `/api/certifications/` | ✅ | ✅ |
| `/api/contact/` POST | ✅ (anyone may send) | — |
| `/api/contact/` GET | ❌ admin only | — |
| `/api/auth/token/` | POST username/password → JWT | — |

## Installation & running (Fedora / Linux)

Prerequisites: Python 3.12+, Node.js 18+.

### Backend — http://127.0.0.1:8000

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # edit SECRET_KEY inside
python manage.py migrate
python manage.py seed_data
python manage.py createsuperuser   # pick your own username & password
python manage.py runserver
```

### Frontend — http://localhost:5173

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env        # optional; blank = use the /api dev proxy
npm run dev
```

Production build: `npm run build` (output: `frontend/dist/`).

Full steps + troubleshooting: [`docs/PROJECT_SETUP.md`](docs/PROJECT_SETUP.md).

## Deploying the frontend to Vercel (free Hobby plan)

Only the React frontend is deployed to Vercel — Vercel cannot run the
Django backend. Import the GitHub repo, set **Root Directory** to
`frontend`, Framework **Vite**, Build Command `npm run build`, Output
Directory `dist`. Do **not** set `VITE_API_URL`; with it unset the site
falls back to the local content in `frontend/src/config/portfolio.js`, so
all pages still display. `frontend/vercel.json` contains the SPA rewrite
so deep links such as `/projects` load correctly.

**Limitation:** the Django backend is not hosted on Vercel, so the
contact form cannot save messages there — it runs locally only
(`python manage.py runserver` on port 8000).

## Admin panel

http://127.0.0.1:8000/admin/ — log in with the superuser created above.
You can add/edit/delete Profile, Skills, Projects, Experience, Education,
Certifications, and read contact messages there.

### Demo credentials

No password is hardcoded anywhere. Create your own superuser with
`python manage.py createsuperuser` and choose any username/password you
like — for example username `admin` with a strong password you invent
on the spot. Use those credentials at `/admin/` and at
`POST /api/auth/token/` to get a JWT for protected API writes.

## Screenshots

No screenshots are bundled in this ZIP (none were captured in the build
environment). To add them: run the site locally, screenshot the Home,
Projects and Contact pages, save them under `docs/screenshots/` and
link them here.

## Test report

See [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) for the actual test
results from the build environment (backend endpoint checks + frontend
production build). Summary: backend tests pass, all public API endpoints
return 200, valid contact POST returns 201, invalid contact POST returns
400, unauthenticated writes are rejected, and `npm run build` succeeds.

## Future improvements

- Profile photo upload and project image uploads (Django media files)
- Pagination / infinite scroll on the Projects page
- Admin login page in the frontend for editing content without Django Admin
- Email notification on new contact messages (optional, via a free SMTP
  account — deliberately not included so the project needs no setup)
- Unit tests for the Redux slice and form validation
- Deployment guide for a free host (e.g. PythonAnywhere / Render free tier)
