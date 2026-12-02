"""Seed the database with editable sample data.

Run:  python manage.py seed_data
Re-running is safe (uses update_or_create / get_or_create).
Sample rows are flagged is_sample=True — replace them with real data
in Django Admin or by editing frontend/src/config/portfolio.js.
"""
from django.core.management.base import BaseCommand

from experience.models import Experience
from portfolio.models import Certification, Education, Profile, Skill
from projects.models import Project

SKILLS = [
    ("Python", "programming"), ("C/C++", "programming"), ("JavaScript", "programming"),
    ("NumPy", "ai_ml"), ("Pandas", "ai_ml"), ("Matplotlib", "ai_ml"),
    ("Scikit-learn", "ai_ml"), ("TensorFlow", "ai_ml"), ("PyTorch", "ai_ml"),
    ("HTML", "web"), ("CSS", "web"), ("React", "web"), ("Django", "web"),
    ("Django REST Framework", "web"),
    ("Git", "tools"), ("GitHub", "tools"), ("VS Code", "tools"),
    ("Jupyter Notebook", "tools"), ("Postman", "tools"),
]

PROJECTS = [
    {
        "title": "License Plate Recognition",
        "description": "Three-stage pipeline: plate detection (OpenCV), character segmentation, and SVC character recognition trained on 3,060 synthetic samples (34 classes). Includes a Streamlit demo.",
        "category": "ai_ml", "tech_stack": "Python, OpenCV, Scikit-learn, Streamlit",
        "github_url": "https://github.com/SandeepJoshi26/Licence-plate-recognization-",
        "live_url": "https://dfntiwqkndefmc2jnheh7s.streamlit.app/",
        "featured": True, "is_sample": False,
    },
    {
        "title": "Telco Customer Churn Predictor",
        "description": "End-to-end ML project on Telco customer data: cleaning, feature engineering, Logistic Regression training and evaluation (73.8% accuracy), with a Streamlit demo.",
        "category": "ai_ml", "tech_stack": "Python, Pandas, Scikit-learn, Streamlit",
        "github_url": "", "live_url": "", "featured": True, "is_sample": False,
    },
    {
        "title": "Personal Portfolio Website (Sample)",
        "description": "Sample entry — this very project: React + Vite frontend, Django REST Framework backend, SQLite. Replace the description and links with your own deployed version.",
        "category": "web", "tech_stack": "React, Vite, Django, Django REST Framework, SQLite",
        "github_url": "", "live_url": "", "featured": False, "is_sample": True,
    },
    {
        "title": "Student Result Dashboard (Sample)",
        "description": "Sample web project idea: a dashboard that lists students, filters by branch/semester and shows grade summaries. Build it, then replace this placeholder with the real repo link.",
        "category": "web", "tech_stack": "React, Django REST Framework, SQLite",
        "github_url": "", "live_url": "", "featured": False, "is_sample": True,
    },
]


class Command(BaseCommand):
    help = "Seed the database with editable sample portfolio data."

    def handle(self, *args, **options):
        Profile.objects.update_or_create(
            id=1,
            defaults={
                "full_name": "Sandeep Joshi",
                "title": "B.Tech CSE Student · AI / ML",
                "short_bio": "B.Tech Computer Science student specialising in AI/ML. I build machine-learning projects end to end — data, training, evaluation and a working demo — and I am learning full-stack web development with React and Django.",
                "about": "I am a B.Tech Computer Science student focused on artificial intelligence and machine learning. I enjoy turning a dataset into a working product: cleaning the data, training a model, measuring it honestly, and shipping a demo someone can actually use. Alongside ML I am building full-stack skills with React, Django and REST APIs, and I am looking for internship opportunities where I can learn from a real team and contribute real work.",
                "location": "Dwarahat, Uttarakhand, India",
                "email": "",
                "github_url": "https://github.com/SandeepJoshi26",
                "linkedin_url": "",
            },
        )
        for i, (name, cat) in enumerate(SKILLS):
            Skill.objects.update_or_create(name=name, defaults={"category": cat, "order": i})
        Education.objects.update_or_create(
            degree="B.Tech, Computer Science and Engineering",
            institution="Bipin Tripathi Kumaon Institute of Technology, Dwarahat",
            defaults={
                "university": "Veer Madho Singh Bhandari Uttarakhand Technical University",
                "field_of_study": "Computer Science and Engineering (AI/ML focus)",
                "start_year": 2023, "end_year": None,
                "description": "Undergraduate degree with a focus on artificial intelligence and machine learning. EDITABLE — update the years, university and grades in Django Admin.",
            },
        )
        Experience.objects.update_or_create(
            role="AI/ML Intern (Sample — replace with a real role)",
            organisation="Sample Organisation",
            defaults={
                "start_date": "2026-06-01", "end_date": "2026-07-31", "is_current": False,
                "description": "SAMPLE PLACEHOLDER. No real employer is claimed here. Replace this entry in Django Admin with a real internship once you have one, or delete it.",
                "is_sample": True,
            },
        )
        Certification.objects.update_or_create(
            name="Sample Certification — Replace With Your Own",
            issuer="Sample Issuer",
            defaults={
                "issue_date": None, "credential_url": "", "is_sample": True,
                "description": "SAMPLE PLACEHOLDER. Do not present this as a real certificate. Add real certificates in Django Admin with their issuer, date and credential link.",
            },
        )
        for p in PROJECTS:
            Project.objects.update_or_create(title=p["title"], defaults=p)
        self.stdout.write(self.style.SUCCESS("Seed data created/updated successfully."))
