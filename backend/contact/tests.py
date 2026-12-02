from django.test import TestCase
from rest_framework.test import APIClient


class ContactApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_valid_contact_post(self):
        resp = self.client.post("/api/contact/", {
            "name": "Test Person", "email": "test@example.com",
            "subject": "Hello", "message": "This is a test message for the portfolio.",
        }, format="json")
        self.assertEqual(resp.status_code, 201)

    def test_invalid_contact_post(self):
        resp = self.client.post("/api/contact/", {
            "name": "T", "email": "not-an-email", "subject": "Hi", "message": "short",
        }, format="json")
        self.assertEqual(resp.status_code, 400)

    def test_contact_list_is_admin_only(self):
        self.assertIn(self.client.get("/api/contact/").status_code, (401, 403))
