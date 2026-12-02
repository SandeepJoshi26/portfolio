from django.test import TestCase
from rest_framework.test import APIClient

from .models import Profile, Skill


class PortfolioApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        Profile.objects.create(full_name="Sandeep Joshi", title="B.Tech CSE (AI/ML) Student", short_bio="Hi.")
        Skill.objects.create(name="Python", category="programming")

    def test_public_reads(self):
        self.assertEqual(self.client.get("/api/profile/").status_code, 200)
        self.assertEqual(self.client.get("/api/skills/").status_code, 200)

    def test_write_requires_auth(self):
        resp = self.client.post("/api/skills/", {"name": "Go", "category": "programming"}, format="json")
        self.assertIn(resp.status_code, (401, 403))
