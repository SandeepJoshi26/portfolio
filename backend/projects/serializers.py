from rest_framework import serializers

from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    tech_list = serializers.ReadOnlyField()
    category_display = serializers.CharField(source="get_category_display", read_only=True)

    class Meta:
        model = Project
        fields = [
            "id", "title", "description", "category", "category_display",
            "tech_stack", "tech_list", "github_url", "live_url", "image_url",
            "featured", "is_sample", "created_at", "updated_at",
        ]
