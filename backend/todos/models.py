from django.db import models


class Todo(models.Model):
    """A single todo task."""

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "todo"
        verbose_name_plural = "todos"
        # Newest tasks appear first in the API and the admin list.
        ordering = ["-created_at", "-id"]

    def __str__(self):
        return self.title
