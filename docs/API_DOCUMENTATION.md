# API Documentation

Base URL (local): `http://127.0.0.1:8000/api/`
All responses are JSON. List responses are DRF-paginated: `{ "count", "next", "previous", "results": [...] }`.
Public `GET` endpoints need no login. Writes (`POST`/`PUT`/`PATCH`/`DELETE`) need a JWT access token (or a logged-in staff session) — unauthenticated writes return `401`/`403`.

## Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/token/` | Body `{ "username", "password" }` → `{ "access", "refresh" }` |
| POST | `/api/auth/token/refresh/` | Body `{ "refresh": "<token>" }` → new `access` token |

Send the token as: `Authorization: Bearer <access>`

## Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/profile/` | Public | List profile (single row) |
| GET/PUT/PATCH/DELETE | `/api/profile/{id}/` | Write: auth | Profile detail / update |
| POST | `/api/profile/` | Auth | Create profile |
| GET | `/api/skills/` | Public | List skills |
| POST | `/api/skills/` | Auth | Create skill `{name, category, level?, order?}` |
| GET/PUT/PATCH/DELETE | `/api/skills/{id}/` | Write: auth | Skill detail |
| GET | `/api/projects/` | Public | List projects. Query: `?category=ai_ml|web|other`, `?search=<text>` |
| GET | `/api/projects/{id}/` | Public | Project detail |
| POST/PUT/PATCH/DELETE | `/api/projects/{id}/` etc. | Auth | Project CRUD |
| GET | `/api/experience/` | Public | List experience |
| POST/PUT/PATCH/DELETE | `/api/experience/{id}/` etc. | Auth | Experience CRUD |
| GET | `/api/education/` | Public | List education |
| POST/PUT/PATCH/DELETE | `/api/education/{id}/` etc. | Auth | Education CRUD |
| GET | `/api/certifications/` | Public | List certifications |
| POST/PUT/PATCH/DELETE | `/api/certifications/{id}/` etc. | Auth | Certification CRUD |
| POST | `/api/contact/` | Public | Send a message (see below) |
| GET | `/api/contact/` | **Admin only** | List contact messages |
| GET | `/api/contact/{id}/` | **Admin only** | One message |

Skill `category` values: `programming`, `ai_ml`, `web`, `tools`.
Project `category` values: `ai_ml`, `web`, `other`.

## Contact — POST /api/contact/

Request body:
```json
{ "name": "Priya Sharma", "email": "priya@example.com", "subject": "Internship", "message": "Hello, I would like to talk about…" }
```
Validation: name ≥ 2 chars, valid email, subject ≥ 3 chars, message 10–5000 chars.
Server-side spam guard: messages with more than 2 links, or containing
"buy now" / "free money" / "double your crypto", are rejected with `400`.
Rate limit: 10 requests/hour per anonymous IP.
Success: `201` with `{ "detail": "Message received…", "id": 3 }`.
Error: `400` with field errors, e.g. `{ "email": ["Enter a valid email address."] }`.

## Examples (curl)

```bash
# Public reads
curl http://127.0.0.1:8000/api/skills/
curl "http://127.0.0.1:8000/api/projects/?category=ai_ml&search=plate"

# Login and create a skill (replace USER/PASS with your superuser)
TOKEN=$(curl -s -X POST http://127.0.0.1:8000/api/auth/token/ \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"YOUR_PASSWORD"}' | python3 -c 'import sys,json;print(json.load(sys.stdin)["access"])')
curl -X POST http://127.0.0.1:8000/api/skills/ \
  -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"SQL","category":"programming"}'

# Contact form
curl -X POST http://127.0.0.1:8000/api/contact/ \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test Person","email":"test@example.com","subject":"Hello","message":"This is a test message for the portfolio."}'
```

## Status codes

`200` OK · `201` Created · `400` Validation error · `401` No/invalid token ·
`403` Forbidden (e.g. non-admin reading contact messages) · `404` Not found ·
`429` Too many contact submissions.
