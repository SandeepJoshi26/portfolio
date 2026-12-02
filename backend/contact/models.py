"""Contact messages — stored in SQLite, visible only to staff/admin."""
from django.core.validators import MaxLengthValidator, MinLengthValidator
from django.db import models

from portfolio.models import TimeStampedModel


class ContactMessage(TimeStampedModel):
    name = models.CharField(max_length=120, validators=[MinLengthValidator(2)])
    email = models.EmailField()
    subject = models.CharField(max_length=200, validators=[MinLengthValidator(3)])
    message = models.TextField(validators=[MinLengthValidator(10), MaxLengthValidator(5000)])
    is_read = models.BooleanField(default=False)
    ip_address = models.GenericIPAddressField(null=True, blank=True)

    def __str__(self):
        return f"{self.name} — {self.subject}"

    class Meta:
        ordering = ["-created_at"]
