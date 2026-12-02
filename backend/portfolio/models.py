"""Profile, Skill, Education and Certification models."""
from django.core.validators import MaxLengthValidator, MinLengthValidator, URLValidator
from django.db import models


class TimeStampedModel(models.Model):
    """Shared created/updated timestamps."""

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class Profile(TimeStampedModel):
    """Single-row site-owner profile. Keep only one row (enforced in admin/seed)."""

    full_name = models.CharField(max_length=120)
    title = models.CharField(max_length=200, help_text="e.g. B.Tech CSE (AI/ML) Student")
    short_bio = models.TextField(validators=[MaxLengthValidator(1000)])
    about = models.TextField(blank=True)
    location = models.CharField(max_length=120, blank=True)
    email = models.EmailField(blank=True)
    github_url = models.URLField(blank=True, validators=[URLValidator()])
    linkedin_url = models.URLField(blank=True, validators=[URLValidator()])
    twitter_url = models.URLField(blank=True, validators=[URLValidator()])
    resume_url = models.URLField(blank=True, help_text="Link to resume file, if hosted elsewhere")
    profile_image_url = models.URLField(blank=True)

    def __str__(self):
        return self.full_name

    class Meta:
        verbose_name = "Profile"
        verbose_name_plural = "Profile"
        ordering = ["id"]


class Skill(TimeStampedModel):
    """A skill, grouped by category. No proficiency percentages by design."""

    CATEGORY_CHOICES = [
        ("programming", "Programming"),
        ("ai_ml", "AI / ML"),
        ("web", "Web Development"),
        ("tools", "Tools"),
    ]
    name = models.CharField(max_length=80, unique=True)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="programming")
    # Optional free-text level such as "Working knowledge" — never a fake %.
    level = models.CharField(max_length=80, blank=True)
    order = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.name} ({self.get_category_display()})"

    class Meta:
        ordering = ["category", "order", "name"]


class Education(TimeStampedModel):
    degree = models.CharField(max_length=200)
    institution = models.CharField(max_length=200)
    university = models.CharField(max_length=200, blank=True)
    field_of_study = models.CharField(max_length=200, blank=True)
    start_year = models.PositiveIntegerField()
    end_year = models.PositiveIntegerField(null=True, blank=True, help_text="Leave blank if ongoing")
    description = models.TextField(blank=True)
    grade = models.CharField(max_length=80, blank=True, help_text="e.g. CGPA, only if real and known")

    def clean(self):
        from django.core.exceptions import ValidationError

        if self.end_year and self.end_year < self.start_year:
            raise ValidationError("End year cannot be before start year.")

    def __str__(self):
        return f"{self.degree} — {self.institution}"

    class Meta:
        ordering = ["-start_year"]


class Certification(TimeStampedModel):
    """Only real certificates belong here. Seed data uses clearly-marked SAMPLE rows."""

    name = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)
    issue_date = models.DateField(null=True, blank=True)
    credential_url = models.URLField(blank=True)
    is_sample = models.BooleanField(
        default=False, help_text="Tick this for placeholder/sample entries shown until a real certificate is added."
    )
    description = models.TextField(blank=True)

    def __str__(self):
        return f"{self.name} — {self.issuer}"

    class Meta:
        ordering = ["-issue_date", "name"]
