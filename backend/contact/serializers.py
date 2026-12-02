import re

from rest_framework import serializers

from .models import ContactMessage

# Very small server-side spam guard: links and obvious spam words are rejected.
SPAM_PATTERNS = [r"https?://\S{0,3}\s*$", r"buy now", r"crypto.*double", r"free money"]
URL_RE = re.compile(r"https?://|www\.", re.IGNORECASE)


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "subject", "message", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_message(self, value):
        # Reject messages that are mostly links (common spam pattern).
        if len(URL_RE.findall(value)) > 2:
            raise serializers.ValidationError("Too many links in the message.")
        lowered = value.lower()
        for pat in ("buy now", "free money", "double your crypto"):
            if pat in lowered:
                raise serializers.ValidationError("Message looks like spam.")
        return value

    def validate(self, attrs):
        # Honeypot-style sanity: name/subject should not be a URL.
        if URL_RE.search(attrs.get("name", "")) or URL_RE.search(attrs.get("subject", "")):
            raise serializers.ValidationError("Name and subject must not contain links.")
        return attrs
