# Database Schema (SQLite — `backend/db.sqlite3`)

Engine: `django.db.backends.sqlite3`. No other database is used.
Every model has `created_at` and `updated_at` timestamps (via the abstract
`TimeStampedModel` in `portfolio/models.py`).

## Tables

### portfolio_profile
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| full_name | varchar(120) | |
| title | varchar(200) | e.g. "B.Tech CSE Student · AI / ML" |
| short_bio | text | ≤ 1000 chars |
| about | text | |
| location | varchar(120) | |
| email | email | blank allowed |
| github_url / linkedin_url / twitter_url / resume_url / profile_image_url | URL | blank allowed |
| created_at / updated_at | datetime | |

One row is expected (seeded with id 1).

### portfolio_skill
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| name | varchar(80), unique | |
| category | varchar(20) | `programming` / `ai_ml` / `web` / `tools` |
| level | varchar(80) | free text, e.g. "Working knowledge" — **no % scores** |
| order | int | display order |
| created_at / updated_at | datetime | |

### portfolio_education
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| degree / institution / university / field_of_study | varchar | |
| start_year | int | |
| end_year | int, nullable | blank = ongoing; validated ≥ start_year |
| description | text | |
| grade | varchar(80) | only if real and known |
| created_at / updated_at | datetime | |

### portfolio_certification
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| name / issuer | varchar | |
| issue_date | date, nullable | |
| credential_url | URL | |
| is_sample | bool | `True` = placeholder, not a real certificate |
| description | text | |
| created_at / updated_at | datetime | |

### projects_project
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| title | varchar(200) | |
| description | text | |
| category | varchar(20) | `ai_ml` / `web` / `other` |
| tech_stack | varchar(500) | comma-separated; `tech_list` property splits it |
| github_url / live_url / image_url | URL | blank allowed |
| featured | bool | shown on the Home page |
| is_sample | bool | `True` = placeholder project |
| created_at / updated_at | datetime | |

### experience_experience
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| role / organisation | varchar | |
| start_date / end_date | date | end blank = current; validated end ≥ start |
| is_current | bool | |
| description | text | |
| is_sample | bool | `True` = placeholder, no real employer claimed |
| created_at / updated_at | datetime | |

### contact_contactmessage
| Field | Type | Notes |
|---|---|---|
| id | AutoField PK | |
| name | varchar(120) | ≥ 2 chars |
| email | email | |
| subject | varchar(200) | ≥ 3 chars |
| message | text | 10–5000 chars |
| is_read | bool | managed in Admin |
| ip_address | IP, nullable | stored for abuse review |
| created_at / updated_at | datetime | |

No foreign keys between portfolio tables — each resource is independent,
which keeps the demo schema simple and easy to explain in a viva.
Relationships: none required; the frontend joins by category, not by FK.

## Migrations

Generated with `python manage.py makemigrations` and applied with
`python manage.py migrate`. To rebuild from scratch, delete `db.sqlite3`
and re-run `migrate` + `seed_data` (see PROJECT_SETUP.md).
