# Project Setup (Fedora / Linux)

Prerequisites: Python 3.12+, Node.js 18+ (tested with Node 24), Git.
No paid service, no cloud database, no email service is needed.

## 1. Clone / extract

```bash
git clone <your-repo-url>        # or: unzip dark-modern-fullstack-portfolio.zip
cd portfolio-project
```

## 2. Backend (Django, port 8000)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env            # then edit SECRET_KEY inside .env
python manage.py migrate
python manage.py seed_data      # sample profile, skills, projects, education
python manage.py createsuperuser   # choose your own username/password
python manage.py runserver      # http://127.0.0.1:8000/
```

Admin panel: http://127.0.0.1:8000/admin/ — log in with the superuser you
just created. Manage Profile, Skills, Projects, Experience, Education,
Certifications and Contact Messages there.

Useful checks:
```bash
python manage.py check          # Django system checks
python manage.py test           # API tests (profile/skills/projects/contact)
```

## 3. Frontend (React + Vite, port 5173)

In a **second terminal** (keep the backend running):

```bash
cd frontend
npm install
cp .env.example .env            # optional; blank VITE_API_URL uses the /api proxy
npm run dev                     # http://localhost:5173/
```

Production build:
```bash
npm run build                   # output in frontend/dist/
npm run preview
```

## 4. Run both at once

| Service | Command | URL |
|---|---|---|
| Backend | `cd backend && source venv/bin/activate && python manage.py runserver` | http://127.0.0.1:8000 |
| Frontend | `cd frontend && npm run dev` | http://localhost:5173 |

The Vite dev server proxies `/api/*` to `http://127.0.0.1:8000`, so the
frontend works with no extra CORS setup in development.

## 5. Editing your content

- **Fastest:** edit `frontend/src/config/portfolio.js` (one central file).
  The site falls back to this file if the backend is not running.
- **Proper way:** edit the same data in Django Admin — the frontend reads
  it from the API when the backend is up.
- **Resume:** replace `frontend/public/resume.pdf` with your real resume
  (keep the same filename so the Download Resume button keeps working).
- **Photo:** add a photo to `frontend/src/assets/` and set
  `profileImageUrl` in the config.

## 6. Troubleshooting

- `port already in use` — stop the other server, or run
  `python manage.py runserver 8001` / `npm run dev -- --port 5174`.
- Frontend shows local data instead of API data — the backend is probably
  not running; the fallback is intentional. Start the backend and refresh.
- `401` on a write — log in at `/api/auth/token/` and send
  `Authorization: Bearer <access>` (see API_DOCUMENTATION.md).
- Contact form returns `429` — more than 10 submissions/hour from one IP;
  wait, or restart the server (in-memory throttle resets).
