from django.test import TestCase
from rest_framework.test import APIClient

from .models import Project


class ProjectApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        Project.objects.create(
            title="License Plate Recognition", description="Detects plates.",
            category="ai_ml", tech_stack="Python, OpenCV, Scikit-learn",
        )

    def test_list_and_detail(self):
        self.assertEqual(self.client.get("/api/projects/").status_code, 200)
        p = Project.objects.first()
        self.assertEqual(self.client.get(f"/api/projects/{p.id}/").status_code, 200)

    def test_search_and_filter(self):
        self.assertEqual(self.client.get("/api/projects/?search=License").status_code, 200)
        self.assertEqual(self.client.get("/api/projects/?category=ai_ml").status_code, 200)
