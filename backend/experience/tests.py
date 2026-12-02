from django.test import TestCase
from rest_framework.test import APIClient

from .models import Experience


class ExperienceApiTests(TestCase):
    def test_list(self):
        Experience.objects.create(
            role="AI/ML Intern (Sample)", organisation="Sample Organisation",
            start_date="2026-06-01", is_sample=True,
        )
        self.assertEqual(APIClient().get("/api/experience/").status_code, 200)
