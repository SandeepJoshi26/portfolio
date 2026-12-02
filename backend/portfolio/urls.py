from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import CertificationViewSet, EducationViewSet, ProfileViewSet, SkillViewSet

router = DefaultRouter()
router.register(r"profile", ProfileViewSet, basename="profile")
router.register(r"skills", SkillViewSet, basename="skill")
router.register(r"education", EducationViewSet, basename="education")
router.register(r"certifications", CertificationViewSet, basename="certification")

urlpatterns = [path("", include(router.urls))]
