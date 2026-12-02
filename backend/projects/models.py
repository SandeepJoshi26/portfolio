"""Project model."""
from django.db import models

from portfolio.models import TimeStampedModel


class Project(TimeStampedModel):
    CATEGORY_CHOICES = [
        ("ai_ml", "AI / ML"),
        ("web", "Web Development"),
        ("other", "Other"),
    ]
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="ai_ml")
    tech_stack = models.CharField(
        max_length=500, help_text="Comma-separated, e.g. Python, Scikit-learn, Streamlit"
    )
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    image_url = models.URLField(blank=True)
    featured = models.BooleanField(default=False)
    is_sample = models.BooleanField(default=False, help_text="Tick for sample/placeholder projects.")

    @property
    def tech_list(self):
        return [t.strip() for t in self.tech_stack.split(",") if t.strip()]

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["-featured", "-created_at"]
