"""Experience / internship model. Only real roles belong here; seed rows are SAMPLE."""
from django.db import models

from portfolio.models import TimeStampedModel


class Experience(TimeStampedModel):
    role = models.CharField(max_length=200)
    organisation = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True, help_text="Leave blank if current")
    is_current = models.BooleanField(default=False)
    description = models.TextField(blank=True)
    is_sample = models.BooleanField(default=False, help_text="Tick for sample/placeholder entries.")

    def clean(self):
        from django.core.exceptions import ValidationError

        if self.end_date and self.end_date < self.start_date:
            raise ValidationError("End date cannot be before start date.")

    def __str__(self):
        return f"{self.role} — {self.organisation}"

    class Meta:
        ordering = ["-start_date"]
