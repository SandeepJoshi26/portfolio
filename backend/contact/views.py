from rest_framework import status, viewsets
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

from .models import ContactMessage
from .serializers import ContactMessageSerializer


class ContactThrottle(AnonRateThrottle):
    rate = "10/hour"  # basic abuse protection for the public form


class ContactMessageViewSet(viewsets.ModelViewSet):
    """
    POST /api/contact/ is public (anyone may send a message).
    GET /api/contact/ (list/detail) is admin-only — messages are never public.
    PUT/PATCH/DELETE are admin-only.
    """

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    throttle_classes = [ContactThrottle]

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        return [IsAdminUser()]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(ip_address=self._client_ip(request))
        return Response(
            {"detail": "Message received. Thank you — I will get back to you soon.", "id": serializer.data["id"]},
            status=status.HTTP_201_CREATED,
        )

    @staticmethod
    def _client_ip(request):
        forwarded = request.META.get("HTTP_X_FORWARDED_FOR")
        if forwarded:
            return forwarded.split(",")[0].strip()
        return request.META.get("REMOTE_ADDR")
