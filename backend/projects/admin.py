from django.contrib import admin

from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "featured", "is_sample", "created_at")
    list_filter = ("category", "featured", "is_sample")
    search_fields = ("title", "description", "tech_stack")
