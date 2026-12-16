from rest_framework import serializers

from .models import Todo


class TodoSerializer(serializers.ModelSerializer):
    """Serialize Todo instances and validate incoming API data."""

    class Meta:
        model = Todo
        fields = ("id", "title", "description", "is_completed", "created_at", "updated_at")
        read_only_fields = ("id", "created_at", "updated_at")
        extra_kwargs = {
            "description": {"allow_blank": True, "required": False},
        }

    def validate_title(self, value):
        # CharField already strips surrounding whitespace, but this gives a
        # clear, explicit error for titles that contain only spaces.
        title = value.strip()
        if not title:
            raise serializers.ValidationError("Title cannot be empty or whitespace only.")
        return title
