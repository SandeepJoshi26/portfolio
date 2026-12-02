from django.contrib import admin

from .models import Experience


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "organisation", "start_date", "end_date", "is_current", "is_sample")
    list_filter = ("is_current", "is_sample")
    search_fields = ("role", "organisation")
